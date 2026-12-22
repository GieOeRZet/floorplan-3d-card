(()=>{var gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vf=0,zh=1,Wf=2;var Gs=1,Xf=2,qr=3,xs=0,Tn=1,Re=2,Vs=0,Yr=1,Qo=2,kh=3,Hh=4,qf=5;var Ws=100,Yf=101,Zf=102,$f=103,Jf=104,Kf=200,jf=201,Qf=202,td=203,Gh=204,Vh=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,ll=0,cl=1,hl=2,Er=3,ul=4,fl=5,dl=6,pl=7,Wh=0,hd=1,ud=2,Bi=0,Xh=1,qh=2,Yh=3,Zh=4,$h=5,Jh=6,Kh=7;var jh=300,es=301,ys=302,ta=303,ea=304,bn=1e3,Ii=1001,ml=1002,rn=1003,Vl=1004;var Qh=1005;var pn=1006,fd=1007;var Xs=1008;var Wn=1009,tu=1010,eu=1011,Zr=1012,Wl=1013,Si=1014,zn=1015,bi=1016,Xl=1017,ql=1018,qs=1020,nu=35902,iu=35899,su=1021,ru=1022,Ei=1023,Ni=1026,zi=1027,Yl=1028,Zl=1029,vs=1030,$l=1031;var Jl=1033,na=33776,ia=33777,sa=33778,ra=33779,Kl=35840,jl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37488,rc=37489,oa=37490,oc=37491,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,_c=37818,xc=37819,yc=37820,vc=37821,Mc=36492,Sc=36494,bc=36495,Ec=36283,wc=36284,aa=36285,Tc=36286;var Eo=2300,gl=2301,rl=2302,Th=2303,Ah=2400,Rh=2401,Ch=2402;var dd=3200;var Ac=0,pd=1,ns="",ge="srgb",wo="srgb-linear",To="linear",We="srgb";var ol=7680;var md=519,gd=512,_d=513,xd=514,ou=515,yd=516,vd=517,au=518,lu=519,cu=35044;var hu="300 es",ri=2e3,wr=2001;function Em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wm.Float16Array=Float16Array);function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){let i=Tr("canvas");return i.style.display="block",i}var $u={},Ar=null;function Ao(...i){let t="THREE."+i.shift();Ar?Ar("log",t,...i):console.log(t,...i)}function Sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Sd(i);let t="THREE."+i.shift();if(Ar)Ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=Sd(i);let t="THREE."+i.shift();if(Ar)Ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Li(...i){let t=i.join(" ");t in $u||($u[t]=!0,pe(...i))}function bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ed={[ll]:ll,[hl]:dl,[ul]:ul,[Er]:fl,[cl]:cl,[dl]:hl,[pl]:pl,[fl]:Er},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,vo=Math.PI/180,Rr=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function uu(i,t){return(i%t+t)%t}function Am(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rm(i,t,e){return i!==t?(e-i)/(t-i):0}function Mo(i,t,e){return(1-e)*i+e*t}function Cm(i,t,e,n){return Mo(i,t,1-Math.exp(-e*n))}function Pm(i,t=1){return t-Math.abs(uu(i,t*2)-t)}function Im(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nm(i,t){return i+Math.random()*(t-i)}function Um(i){return i*(.5-Math.random())}function Om(i){i!==void 0&&(Ju=i);let t=Ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fm(i){return i*vo}function Bm(i){return i*Rr}function zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function km(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function la(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*u,a*c);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var un={DEG2RAD:vo,RAD2DEG:Rr,generateUUID:is,clamp:Ae,euclideanModulo:uu,mapLinear:Am,inverseLerp:Rm,lerp:Mo,damp:Cm,pingpong:Pm,smoothstep:Im,smootherstep:Lm,randInt:Dm,randFloat:Nm,randFloatSpread:Um,seededRandom:Om,degToRad:Fm,radToDeg:Bm,isPowerOfTwo:zm,ceilPowerOfTwo:km,floorPowerOfTwo:la,setQuaternionFromProperEuler:Hm,normalize:du,denormalize:fu},Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==p||u!==d){let m=l*f+c*p+u*d+h*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);g=Math.sin(g*x)/E,a=Math.sin(a*x)/E,l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+v*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+u*h+l*p-c*f,t[e+1]=l*d+u*f+c*h-a*p,t[e+2]=c*d+u*p+a*f-l*h,t[e+3]=u*d-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new J,Ku=new Qn,Me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],x=s[1],E=s[4],y=s[7],w=s[2],S=s[5],_=s[8];return r[0]=o*v+a*x+l*w,r[3]=o*m+a*E+l*S,r[6]=o*g+a*y+l*_,r[1]=c*v+u*x+h*w,r[4]=c*m+u*E+h*S,r[7]=c*g+u*y+h*_,r[2]=f*v+p*x+d*w,r[5]=f*m+p*E+d*S,r[8]=f*g+p*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,d=e*h+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(t,e)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-t)),this}translate(t,e){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new Me,ju=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wo]:{primaries:t,whitePoint:n,transfer:To,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:We,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}var Ie=Gm();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=Tr("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vm=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eh(s[o].image)):r.push(eh(s[o]))}else r=eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Wm=0,nh=new J,In=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=pn,o=Xs,a=Ei,l=Wn,c=i.DEFAULT_ANISOTROPY,u=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=is(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bn:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bn:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=jh;In.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(p+1)/2,w=(g+1)/2,S=(u+f)/4,_=(h+v)/4,M=(d+m)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-d)*(m-d)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-d)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ro=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,p,d,v,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,p,d,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f+v*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=d*c-p,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=d*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+d,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xm,t,qm)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),os.crossVectors(n,Kn),os.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),os.crossVectors(n,Kn)),os.normalize(),Ea.crossVectors(Kn,os),s[0]=os.x,s[4]=Ea.x,s[8]=Kn.x,s[1]=os.y,s[5]=Ea.y,s[9]=Kn.y,s[2]=os.z,s[6]=Ea.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],x=n[3],E=n[7],y=n[11],w=n[15],S=s[0],_=s[4],M=s[8],A=s[12],b=s[1],T=s[5],U=s[9],D=s[13],k=s[2],G=s[6],st=s[10],Q=s[14],X=s[3],W=s[7],q=s[11],z=s[15];return r[0]=o*S+a*b+l*k+c*X,r[4]=o*_+a*T+l*G+c*W,r[8]=o*M+a*U+l*st+c*q,r[12]=o*A+a*D+l*Q+c*z,r[1]=u*S+h*b+f*k+p*X,r[5]=u*_+h*T+f*G+p*W,r[9]=u*M+h*U+f*st+p*q,r[13]=u*A+h*D+f*Q+p*z,r[2]=d*S+v*b+m*k+g*X,r[6]=d*_+v*T+m*G+g*W,r[10]=d*M+v*U+m*st+g*q,r[14]=d*A+v*D+m*Q+g*z,r[3]=x*S+E*b+y*k+w*X,r[7]=x*_+E*T+y*G+w*W,r[11]=x*M+E*U+y*st+w*q,r[15]=x*A+E*D+y*Q+w*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],d=t[3],v=t[7],m=t[11],g=t[15],x=l*p-c*f,E=a*p-c*h,y=a*f-l*h,w=o*p-c*u,S=o*f-l*u,_=o*h-a*u;return e*(v*x-m*E+g*y)-n*(d*x-m*w+g*S)+s*(d*E-v*w+g*_)-r*(d*y-v*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],d=t[12],v=t[13],m=t[14],g=t[15],x=e*a-n*o,E=e*l-s*o,y=e*c-r*o,w=n*l-s*a,S=n*c-r*a,_=s*c-r*l,M=u*v-h*d,A=u*m-f*d,b=u*g-p*d,T=h*m-f*v,U=h*g-p*v,D=f*g-p*m,k=x*D-E*U+y*T+w*b-S*A+_*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return t[0]=(a*D-l*U+c*T)*G,t[1]=(s*U-n*D-r*T)*G,t[2]=(v*_-m*S+g*w)*G,t[3]=(f*S-h*_-p*w)*G,t[4]=(l*b-o*D-c*A)*G,t[5]=(e*D-s*b+r*A)*G,t[6]=(m*y-d*_-g*E)*G,t[7]=(u*_-f*y+p*E)*G,t[8]=(o*U-a*b+c*M)*G,t[9]=(n*b-e*U-r*M)*G,t[10]=(d*S-v*y+g*x)*G,t[11]=(h*y-u*S-p*x)*G,t[12]=(a*A-o*T-l*M)*G,t[13]=(e*T-n*A+s*M)*G,t[14]=(v*E-d*w-m*x)*G,t[15]=(u*w-h*E+f*x)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,d=r*h,v=o*u,m=o*h,g=a*h,x=l*c,E=l*u,y=l*h,w=n.x,S=n.y,_=n.z;return s[0]=(1-(v+g))*w,s[1]=(p+y)*w,s[2]=(d-E)*w,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(f+g))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(d+E)*_,s[9]=(m-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,u=1/a,h=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===ri)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===wr)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===ri)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===wr)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new J,mi=new Fe,Xm=new J(0,0,0),qm=new J(1,1,1),os=new J,Ea=new J,Kn=new J,tf=new Fe,ef=new Qn,Ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ym=0,nf=new J,or=new Qn,Wi=new Fe,wa=new J,lo=new J,Zm=new J,$m=new Qn,sf=new J(1,0,0),rf=new J(0,1,0),of=new J(0,0,1),af={type:"added"},Jm={type:"removed"},ar={type:"childadded",child:null},ih={type:"childremoved",child:null},sh=!0,rh=!0,mn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Ji,n=new Qn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Me}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=sh,this.matrixWorldAutoUpdate=rh,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(lo,wa,this.up):Wi.lookAt(wa,lo,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Wi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),ar.child=t,this.dispatchEvent(ar),ar.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jm),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rh=t}};mn.DEFAULT_UP=new J(0,1,0);var Le=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function oh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=uu(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oh(o,r,t+1/3),this.g=oh(o,r,t),this.b=oh(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return Ie.workingToColorSpace(Cn.copy(this),t),Math.round(Ae(Cn.r*255,0,255))*65536+Math.round(Ae(Cn.g*255,0,255))*256+Math.round(Ae(Cn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=ge){Ie.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ls),gi.s===0&&(gi.h=Ls.h),Ls.s===0&&(Ls.h=gi.h);let n=Mo(gi.h,Ls.h,e),s=Mo(gi.s,Ls.s,e),r=Mo(gi.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new oe;oe.NAMES=wd;var Fs=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new J,Xi=new J,ah=new J,qi=new J,lr=new J,cr=new J,lf=new J,lh=new J,ch=new J,hh=new J,uh=new Ye,fh=new Ye,dh=new Ye,Lr=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Xi.subVectors(n,e),ah.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Xi),l=_i.dot(ah),c=Xi.dot(Xi),u=Xi.dot(ah),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,d=(o*u-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,n),dh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Xi.subVectors(t,e),_i.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),_i.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),lh.subVectors(t,n);let l=lr.dot(lh),c=cr.dot(lh);if(l<=0&&c<=0)return e.copy(n);ch.subVectors(t,s);let u=lr.dot(ch),h=cr.dot(ch);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(lr,o);hh.subVectors(t,r);let p=lr.dot(hh),d=cr.dot(hh);if(d>=0&&p<=d)return e.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(cr,a);let m=u*d-p*h;if(m<=0&&h-u>=0&&p-d>=0)return lf.subVectors(r,s),a=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(lf,a);let g=1/(m+v+f);return o=v*g,a=f*g,e.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(co),Aa.subVectors(this.max,co),hr.subVectors(t.a,co),ur.subVectors(t.b,co),fr.subVectors(t.c,co),!ph(jm,hr,ur,fr,Aa)))return!1;as.subVectors(ur,hr),ls.subVectors(fr,ur),Ds.subVectors(hr,fr);let e=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Ds.z,Ds.y,as.z,0,-as.x,ls.z,0,-ls.x,Ds.z,0,-Ds.x,-as.y,as.x,0,-ls.y,ls.x,0,-Ds.y,Ds.x,0];return ph(e,hr,ur,fr,Aa)?(Ra.crossVectors(as,ls),e=[Ra.x,Ra.y,Ra.z],ph(e,hr,ur,fr,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new J,new J,new J,new J,new J,new J,new J,new J],xi=new J,Ta=new oi,hr=new J,ur=new J,fr=new J,as=new J,ls=new J,Ds=new J,co=new J,Aa=new J,Ra=new J,Ns=new J,jm=[1,0,0,0,1,0,0,0,1];function ph(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var hn=new J,Ca=new Tt,Qm=0,Vn=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):du(t,this.array)}};var Dr=class extends Vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends Vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},t0=new oi,ho=new J,mh=new J,Ui=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):t0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(mh)),this.expandByPoint(ho.copy(t.center).sub(mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},e0=0,si=new Fe,gh=new mn,dr=new J,jn=new oi,uo=new oi,Ci=new J,Pa=new J,Ia=new J,De=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?Nr:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return gh.lookAt(t),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,jn.min),Ia.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(Ia)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pa.addVectors(jn.min,uo.min),Ia.addVectors(jn.max,uo.max),jn.expandByPoint(Pa),jn.expandByPoint(Ia)):(jn.expandByPoint(uo.min),jn.expandByPoint(uo.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ci.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(t,c),Ci.add(dr)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new J,l[A]=new J;let u=new J,h=new J,f=new J,p=new Tt,d=new Tt,v=new Tt,m=new J,g=new J;function x(A,b,T){c[A]=c[b]=c[T]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,T),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),v.fromBufferAttribute(r,T),h.sub(u),f.sub(u),d.sub(p),v.sub(p);let U=1/(d.x*v.y-v.x*d.y);isFinite(U)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(U),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(U),a[A].add(m),a[b].add(m),a[T].add(m),l[A].add(g),l[b].add(g),l[T].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,b=E.length;A<b;++A){let T=E[A],U=T.start,D=T.count;for(let k=U,G=Math.min(t.count,U+D);k<G;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new J,w=new J,S=new J,_=new J;function M(A){S.fromBufferAttribute(s,A),_.copy(S);let b=a[A];y.copy(b),y.sub(S.multiplyScalar(S.dot(b))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,b);let U=w.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,U)}for(let A=0,b=n.count;A<b;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,u=new J,h=new J;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let g=0;g<u;g++)f[d++]=c[p++]}return new Vn(f,u,h)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new J,Ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):du(t,this.data.array)}},_h=new J,n0=new J,i0=new Me,Bn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_h.subVectors(n,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||i0.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},s0=0,vi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Yr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Or=class extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,fo=new J,mr=new J,gr=new J,_r=new Tt,po=new Tt,Td=new Fe,La=new J,mo=new J,Da=new J,hf=new Tt,xh=new Tt,uf=new Tt,Po=class extends mn{constructor(t=new Or){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Co(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Ur(n,3,0,!1)),pr.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=pr,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Na(La.set(-.5,-.5,0),gr,o,mr,s,r),Na(mo.set(.5,-.5,0),gr,o,mr,s,r),Na(Da.set(.5,.5,0),gr,o,mr,s,r),hf.set(0,0),xh.set(1,0),uf.set(1,1);let a=t.ray.intersectTriangle(La,mo,Da,!1,fo);if(a===null&&(Na(mo.set(-.5,.5,0),gr,o,mr,s,r),xh.set(0,1),a=t.ray.intersectTriangle(La,Da,mo,!1,fo),a===null))return;let l=t.ray.origin.distanceTo(fo);l<t.near||l>t.far||e.push({distance:l,point:fo.clone(),uv:Lr.getInterpolation(fo,La,mo,Da,hf,xh,uf,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Na(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(po.x=r*_r.x-s*_r.y,po.y=s*_r.x+r*_r.y):po.copy(_r),i.copy(t),i.x+=po.x,i.y+=po.y,i.applyMatrix4(Td)}var Zi=new J,yh=new J,Ua=new J,Oa=new J,Ki=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yh.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ua),a=Oa.dot(this.direction),l=-Oa.dot(Ua),c=Oa.lengthSq(),u=Math.abs(1-o*o),h,f,p,d;if(u>0)if(h=o*l-a,f=o*a-l,d=r*u,h>=0)if(f>=-d)if(f<=d){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-d?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=d?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(yh).addScaledVector(Ua,f),p}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,E=n.z-o.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(u),_,M,A,b,T,U,D,k,G,st,Q,X;if(y>=w&&y>=S?(A=l,U=h,G=d,X=g,l>=0?(_=c,M=u,b=f,T=p,D=v,k=m,st=x,Q=E):(_=u,M=c,b=p,T=f,D=m,k=v,st=E,Q=x)):w>=S?(A=c,U=f,G=v,X=x,c>=0?(_=u,M=l,b=p,T=h,D=m,k=d,st=E,Q=g):(_=l,M=u,b=h,T=p,D=d,k=m,st=g,Q=E)):(A=u,U=p,G=m,X=E,u>=0?(_=l,M=c,b=h,T=f,D=d,k=v,st=g,Q=x):(_=c,M=l,b=f,T=h,D=v,k=d,st=x,Q=g)),A===0)return null;let W=_/A,q=M/A,z=1/A,H=b-W*U,K=T-q*U,B=D-W*G,N=k-q*G,O=st-W*X,at=Q-q*X,j=O*N-at*B,pt=H*at-K*O,ct=B*K-N*H;if(s){if(j<0||pt<0||ct<0)return null}else if((j<0||pt<0||ct<0)&&(j>0||pt>0||ct>0))return null;let mt=j+pt+ct;if(mt===0)return null;let et=z*(j*U+pt*G+ct*X);return(mt>0?et<0:et>0)?null:this.at(et/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ff=new Fe,Us=new Ki,Fa=new Ui,df=new J,Ba=new J,za=new J,ka=new J,pf=new J,mf=new J,gf=new J,Ha=new Tt,Ga=new Tt,Va=new Tt,vh=new Ye,Wa=new Ye,_f=new J,Xa=new J,ke=class extends mn{constructor(t=new De,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Wa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(vh.fromBufferAttribute(o[c],e),a?Wa.addScaledVector(vh,h):Wa.addScaledVector(vh.sub(n),h))}n.add(Wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Fa.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Fa,df)===null||Us.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(ff.copy(r).invert(),Us.copy(t.ray).applyMatrix4(ff),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,w=E;y<w;y+=3){let S=a.getX(y),_=a.getX(y+1),M=a.getX(y+2);s=qa(this,g,t,n,c,u,h,S,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let x=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=qa(this,o,t,n,c,u,h,x,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,w=E;y<w;y+=3){let S=y,_=y+1,M=y+2;s=qa(this,g,t,n,c,u,h,S,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let x=m,E=m+1,y=m+2;s=qa(this,o,t,n,c,u,h,x,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function r0(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xs,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xa);return c<e.near||c>e.far?null:{distance:c,point:Xa.clone(),object:i}}function qa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ba),i.getVertexAttribute("position",l,za),i.getVertexAttribute("position",c,ka);let u=r0(i,t,e,n,Ba,za,ka,_f);if(u){let h=new J;Lr.getBarycoord(_f,Ba,za,ka,h),s&&(i.getVertexAttribute("uv",a,Ha),i.getVertexAttribute("uv",l,Ga),i.getVertexAttribute("uv",c,Va),u.uv=new Tt().addScaledVector(Ha,h.x).addScaledVector(Ga,h.y).addScaledVector(Va,h.z)),r&&(i.getVertexAttribute("uv1",a,Ha),i.getVertexAttribute("uv1",l,Ga),i.getVertexAttribute("uv1",c,Va),u.uv1=new Tt().addScaledVector(Ha,h.x).addScaledVector(Ga,h.y).addScaledVector(Va,h.z)),o&&(i.getVertexAttribute("normal",a,pf),i.getVertexAttribute("normal",l,mf),i.getVertexAttribute("normal",c,gf),u.normal=new J().addScaledVector(pf,h.x).addScaledVector(mf,h.y).addScaledVector(gf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new J,materialIndex:0};Lr.getNormal(Ba,za,ka,f.normal),u.face=f,u.barycoord=h}return u}var Oi=class extends In{constructor(t=null,e=1,n=1,s,r,o,a,l,c=rn,u=rn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Fe,xf=new Fe,Ya=[],yf=new oi,o0=new Fe,go=new ke,_o=new Ui,hs=class extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),yf.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),_o.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),xf.multiplyMatrices(n,xr),go.matrixWorld=xf,go.raycast(t,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,Yl,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new Ui,a0=new Tt(.5,.5),Za=new J,us=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],x=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,p-u,g-d,w-x).normalize(),s[1].setComponents(c+o,p+u,g+d,w+x).normalize(),s[2].setComponents(c+a,p+h,g+v,w+E).normalize(),s[3].setComponents(c-a,p-h,g-v,w-E).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,p-f,g-m,w-y).normalize();else if(s[4].setComponents(c-l,p-f,g-m,w-y).normalize(),e===ri)s[5].setComponents(c+l,p+f,g+m,w+y).normalize();else if(e===wr)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=a0.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new Fe,vl=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Br=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ml=new J,Sl=new J,Mf=new Fe,xo=new Ki,$a=new Ui,Mh=new J,Sf=new J,bl=class extends mn{constructor(t=new De,e=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ml.fromBufferAttribute(e,s-1),Sl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(Sl);t.setAttribute("lineDistance",new ce(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;Mf.copy(s).invert(),xo.copy(t.ray).applyMatrix4(Mf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=p,m=d-1;v<m;v+=c){let g=u.getX(v),x=u.getX(v+1),E=Ja(this,t,xo,l,g,x,v);E&&e.push(E)}if(this.isLineLoop){let v=u.getX(d-1),m=u.getX(p),g=Ja(this,t,xo,l,v,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let v=p,m=d-1;v<m;v+=c){let g=Ja(this,t,xo,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Ja(this,t,xo,l,d-1,p,d-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ja(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ml.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ml,Sl,Mh,Sf)>n)return;Mh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mh);if(!(c<t.near||c>t.far))return{distance:c,point:Sf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var bf=new J,Ef=new J,Io=class extends bl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bf.fromBufferAttribute(e,s),Ef.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bf.distanceTo(Ef);t.setAttribute("lineDistance",new ce(n,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zr=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wf=new Fe,Ph=new Ki,Ka=new Ui,ja=new J,Lo=class extends mn{constructor(t=new De,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;wf.copy(s).invert(),Ph.copy(t.ray).applyMatrix4(wf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,v=p;d<v;d++){let m=c.getX(d);ja.fromBufferAttribute(h,m),Tf(ja,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let d=f,v=p;d<v;d++)ja.fromBufferAttribute(h,d),Tf(ja,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(i,t,e,n,s,r,o){let a=Ph.distanceSqToPoint(i);if(a<e){let l=new J;Ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Do=class extends In{constructor(t=[],e=es,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},En=class extends In{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends In{constructor(t,e,n=Si,s,r,o,a=rn,l=rn,c,u=Ni,h=1){if(u!==Ni&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},No=class extends ji{constructor(t,e=Si,n=es,s,r,o=rn,a=rn,l,c=Ni){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Uo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2));function d(v,m,g,x,E,y,w,S,_,M,A){let b=y/_,T=w/M,U=y/2,D=w/2,k=S/2,G=_+1,st=M+1,Q=0,X=0,W=new J;for(let q=0;q<st;q++){let z=q*T-D;for(let H=0;H<G;H++){let K=H*b-U;W[v]=K*x,W[m]=z*E,W[g]=k,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=S>0?1:-1,u.push(W.x,W.y,W.z),h.push(H/_),h.push(1-q/M),Q+=1}}for(let q=0;q<M;q++)for(let z=0;z<_;z++){let H=f+z+G*q,K=f+z+G*(q+1),B=f+(z+1)+G*(q+1),N=f+(z+1)+G*q;l.push(H,K,N),l.push(K,B,N),X+=6}a.addGroup(p,X,A),p+=X,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bs=class i extends De{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,p=2*h+f,d=n*2+r,v=s+1,m=new J,g=new J;for(let x=0;x<=d;x++){let E=0,y=0,w=0,S=0;if(x<=n){let A=x/n,b=A*Math.PI/2;y=-u-t*Math.cos(b),w=t*Math.sin(b),S=-t*Math.cos(b),E=A*h}else if(x<=n+r){let A=(x-n)/r;y=-u+A*e,w=t,S=0,E=h+A*f}else{let A=(x-n-r)/n,b=A*Math.PI/2;y=u+t*Math.sin(b),w=t*Math.cos(b),S=t*Math.sin(b),E=h+f+A*h}let _=Math.max(0,Math.min(1,E/p)),M=0;x===0?M=-.5/s:x===d&&(M=.5/s);for(let A=0;A<=s;A++){let b=A/s,T=b*Math.PI*2,U=Math.sin(T),D=Math.cos(T);g.x=-w*D,g.y=y,g.z=w*U,a.push(g.x,g.y,g.z),m.set(-w*D,S,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+M,_)}if(x>0){let A=(x-1)*v;for(let b=0;b<s;b++){let T=A+b,U=A+b+1,D=x*v+b,k=x*v+b+1;o.push(T,U,D),o.push(U,k,D)}}}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Mi=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new J,u=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],d=0,v=[],m=n/2,g=0;x(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function x(){let y=new J,w=new J,S=0,_=(e-t)/n;for(let M=0;M<=r;M++){let A=[],b=M/r,T=b*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,k=D*l+a,G=Math.sin(k),st=Math.cos(k);w.x=T*G,w.y=-b*n+m,w.z=T*st,h.push(w.x,w.y,w.z),y.set(G,_,st).normalize(),f.push(y.x,y.y,y.z),p.push(D,1-b),A.push(d++)}v.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let b=v[A][M],T=v[A+1][M],U=v[A+1][M+1],D=v[A][M+1];(t>0||A!==0)&&(u.push(b,T,D),S+=3),(e>0||A!==r-1)&&(u.push(T,U,D),S+=3)}c.addGroup(g,S,0),g+=S}function E(y){let w=d,S=new Tt,_=new J,M=0,A=y===!0?t:e,b=y===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let T=d;for(let U=0;U<=s;U++){let k=U/s*l+a,G=Math.cos(k),st=Math.sin(k);_.x=A*st,_.y=m*b,_.z=A*G,h.push(_.x,_.y,_.z),f.push(0,b,0),S.x=G*.5+.5,S.y=st*.5*b+.5,p.push(S.x,S.y),d++}for(let U=0;U<s;U++){let D=w+U,k=T+U;y===!0?u.push(k,k+1,D):u.push(k+1,k,D),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class i extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new J,y=new J,w=new J;for(let S=0;S<e.length;S+=3)p(e[S+0],E),p(e[S+1],y),p(e[S+2],w),l(E,y,w,x)}function l(x,E,y,w){let S=w+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let A=x.clone().lerp(y,M/S),b=E.clone().lerp(y,M/S),T=S-M;for(let U=0;U<=T;U++)U===0&&M===S?_[M][U]=A:_[M][U]=A.clone().lerp(b,U/T)}for(let M=0;M<S;M++)for(let A=0;A<2*(S-M)-1;A++){let b=Math.floor(A/2);A%2===0?(f(_[M][b+1]),f(_[M+1][b]),f(_[M][b])):(f(_[M][b+1]),f(_[M+1][b+1]),f(_[M+1][b]))}}function c(x){let E=new J;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(x),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function u(){let x=new J;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let y=m(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(y,1-w)}d(),h()}function h(){for(let x=0;x<o.length;x+=6){let E=o[x+0],y=o[x+2],w=o[x+4],S=Math.max(E,y,w),_=Math.min(E,y,w);S>.9&&_<.1&&(E<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,E){let y=x*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function d(){let x=new J,E=new J,y=new J,w=new J,S=new Tt,_=new Tt,M=new Tt;for(let A=0,b=0;A<r.length;A+=9,b+=6){x.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),w.copy(x).add(E).add(y).divideScalar(3);let T=m(w);v(S,b+0,x,T),v(_,b+2,E,T),v(M,b+4,y,T)}}function v(x,E,y,w){w<0&&x.x===1&&(o[E]=x.x-1),y.x===0&&y.z===0&&(o[E]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],o=[],a=new J,l=new Fe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Af=new J,Rf=new J,Sh=new pu,bh=new pu,Eh=new pu,Fi=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),c=Rf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Af.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Af),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Sh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,d,v,m),bh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,d,v,m),Eh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,d,v,m)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),bh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Eh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Sh.calc(l),bh.calc(l),Eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function l0(i,t){let e=1-i;return e*e*t}function c0(i,t){return 2*(1-i)*i*t}function h0(i,t){return i*i*t}function So(i,t,e,n){return l0(i,t)+c0(i,e)+h0(i,n)}function u0(i,t){let e=1-i;return e*e*e*t}function f0(i,t){let e=1-i;return 3*e*e*i*t}function d0(i,t){return 3*(1-i)*i*i*t}function p0(i,t){return i*i*i*t}function bo(i,t,e,n,s){return u0(i,t)+f0(i,e)+d0(i,n)+p0(i,s)}var Fo=class extends ei{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends ei{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y),bo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends ei{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qi=class extends ei{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends ei{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends ei{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y),So(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zs=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Cf(a,l.x,c.x,u.x,h.x),Cf(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Fi,CubicBezierCurve:Fo,CubicBezierCurve3:Tl,EllipseCurve:kr,LineCurve:Bo,LineCurve3:Qi,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ko,SplineCurve:zs}),Rl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wn=class extends Rl{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bo(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zo(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Fo(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new kr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ue=class extends wn{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wn().fromJSON(s))}return this}};function m0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ad(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=v0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<a&&(a=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ho(r,o,e,a,l,c,0),o}function Ad(i,t,e,n,s){let r;if(s===I0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Pf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Pf(o/n|0,i[o],i[o+1],r);return r&&Hr(r,r.next)&&(Vo(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hr(e,e.next)||sn(e.prev,e,e.next)===0)){if(Vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&w0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?_0(i,n,s,r):g0(i)){t.push(l.i,i.i,c.i),Vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=x0(ks(i),t),Ho(i,t,e,n,s,r,2)):o===2&&y0(i,t,e,n,s,r):Ho(ks(i),t,e,n,s,r,1);break}}}function g0(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=f&&d.y>=h&&d.y<=p&&yo(s,a,r,l,o,c,d.x,d.y)&&sn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function _0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(u,h,f),v=Math.max(a,l,c),m=Math.max(u,h,f),g=Ih(p,d,t,e,n),x=Ih(v,m,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=g&&y&&y.z<=x;){if(E.x>=p&&E.x<=v&&E.y>=d&&E.y<=m&&E!==s&&E!==o&&yo(a,u,l,h,c,f,E.x,E.y)&&sn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&yo(a,u,l,h,c,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=v&&E.y>=d&&E.y<=m&&E!==s&&E!==o&&yo(a,u,l,h,c,f,E.x,E.y)&&sn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&yo(a,u,l,h,c,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function x0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Hr(n,s)&&Cd(n,e,e.next,s)&&Go(n,s)&&Go(s,n)&&(t.push(n.i,e.i,s.i),Vo(e),Vo(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function y0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&R0(o,a)){let l=Pd(o,a);o=ks(o,o.next),l=ks(l,l.next),Ho(o,t,e,n,s,r,0),Ho(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function v0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ad(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(A0(c))}s.sort(M0);for(let r=0;r<s.length;r++)e=S0(s[r],e);return e}function M0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function S0(i,t){let e=b0(i,t);if(!e)return t;let n=Pd(e,i);return ks(n,n.next),ks(e,e.next)}function b0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Hr(i,e))return e;do{if(Hr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Go(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&E0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function E0(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function w0(i,t,e,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T0(s)}function T0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ih(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function A0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function yo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Rd(i,t,e,n,s,r,o,a)}function R0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!C0(i,t)&&(Go(i,t)&&Go(t,i)&&P0(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||Hr(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hr(i,t){return i.x===t.x&&i.y===t.y}function Cd(i,t,e,n){let s=tl(sn(i,t,e)),r=tl(sn(i,t,n)),o=tl(sn(e,n,i)),a=tl(sn(e,n,t));return!!(s!==r&&o!==a||s===0&&Qa(i,e,t)||r===0&&Qa(i,n,t)||o===0&&Qa(e,i,n)||a===0&&Qa(e,t,n))}function Qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function tl(i){return i>0?1:i<0?-1:0}function C0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Go(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function P0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pd(i,t){let e=Lh(i.i,i.x,i.y),n=Lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pf(i,t,e,n){let s=Lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Dh=class{static triangulate(t,e,n=2){return m0(t,e,n)}},Di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];If(t),Lf(n,t);let o=t.length;e.forEach(If);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lf(n,e[l]);let a=Dh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function If(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ze=class i extends De{constructor(t=new Ue([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:L0,E,y=!1,w,S,_,M;if(g){E=g.getSpacedPoints(u),y=!0,f=!1;let C=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,C),S=new J,_=new J,M=new J}f||(m=0,p=0,d=0,v=0);let A=a.extractPoints(c),b=A.shape,T=A.holes;!Di.isClockWise(b)&&(b=b.reverse());for(let C=0,I=T.length;C<I;C++){let L=T[C];Di.isClockWise(L)&&(T[C]=L.reverse())}function D(C){let L=10000000000000001e-36,Z=C[0];for(let $=1;$<=C.length;$++){let tt=$%C.length,ot=C[tt],Mt=ot.x-Z.x,dt=ot.y-Z.y,bt=Mt*Mt+dt*dt,Y=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(Z.x),Math.abs(Z.y)),Bt=L*Y*Y;if(bt<=Bt){C.splice(tt,1),$--;continue}Z=ot}}D(b),T.forEach(D);let k=T.length,G=b;for(let C=0;C<k;C++){let I=T[C];b=b.concat(I)}function st(C,I,L){return I||de("ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(I,L)}let Q=b.length;function X(C,I,L){let Z,$,tt,ot=C.x-I.x,Mt=C.y-I.y,dt=L.x-C.x,bt=L.y-C.y,Y=ot*ot+Mt*Mt,Bt=ot*bt-Mt*dt;if(Math.abs(Bt)>Number.EPSILON){let Nt=Math.sqrt(Y),se=Math.sqrt(dt*dt+bt*bt),Ot=I.x-Mt/Nt,Ee=I.y+ot/Nt,ne=L.x-bt/se,ue=L.y+dt/se,V=((ne-Ot)*bt-(ue-Ee)*dt)/(ot*bt-Mt*dt);Z=Ot+ot*V-C.x,$=Ee+Mt*V-C.y;let R=Z*Z+$*$;if(R<=2)return new Tt(Z,$);tt=Math.sqrt(R/2)}else{let Nt=!1;ot>Number.EPSILON?dt>Number.EPSILON&&(Nt=!0):ot<-Number.EPSILON?dt<-Number.EPSILON&&(Nt=!0):Math.sign(Mt)===Math.sign(bt)&&(Nt=!0),Nt?(Z=-Mt,$=ot,tt=Math.sqrt(Y)):(Z=ot,$=Mt,tt=Math.sqrt(Y/2))}return new Tt(Z/tt,$/tt)}let W=[];for(let C=0,I=G.length,L=I-1,Z=C+1;C<I;C++,L++,Z++)L===I&&(L=0),Z===I&&(Z=0),W[C]=X(G[C],G[L],G[Z]);let q=[],z,H=W.concat();for(let C=0,I=k;C<I;C++){let L=T[C];z=[];for(let Z=0,$=L.length,tt=$-1,ot=Z+1;Z<$;Z++,tt++,ot++)tt===$&&(tt=0),ot===$&&(ot=0),z[Z]=X(L[Z],L[tt],L[ot]);q.push(z),H=H.concat(z)}let K;if(m===0)K=Di.triangulateShape(G,T);else{let C=[],I=[];for(let L=0;L<m;L++){let Z=L/m,$=p*Math.cos(Z*Math.PI/2),tt=d*Math.sin(Z*Math.PI/2)+v;for(let ot=0,Mt=G.length;ot<Mt;ot++){let dt=st(G[ot],W[ot],tt);pt(dt.x,dt.y,-$),Z===0&&C.push(dt)}for(let ot=0,Mt=k;ot<Mt;ot++){let dt=T[ot];z=q[ot];let bt=[];for(let Y=0,Bt=dt.length;Y<Bt;Y++){let Nt=st(dt[Y],z[Y],tt);pt(Nt.x,Nt.y,-$),Z===0&&bt.push(Nt)}Z===0&&I.push(bt)}}K=Di.triangulateShape(C,I)}let B=K.length,N=d+v;for(let C=0;C<Q;C++){let I=f?st(b[C],H[C],N):b[C];y?(_.copy(w.normals[0]).multiplyScalar(I.x),S.copy(w.binormals[0]).multiplyScalar(I.y),M.copy(E[0]).add(_).add(S),pt(M.x,M.y,M.z)):pt(I.x,I.y,0)}for(let C=1;C<=u;C++)for(let I=0;I<Q;I++){let L=f?st(b[I],H[I],N):b[I];y?(_.copy(w.normals[C]).multiplyScalar(L.x),S.copy(w.binormals[C]).multiplyScalar(L.y),M.copy(E[C]).add(_).add(S),pt(M.x,M.y,M.z)):pt(L.x,L.y,h/u*C)}for(let C=m-1;C>=0;C--){let I=C/m,L=p*Math.cos(I*Math.PI/2),Z=d*Math.sin(I*Math.PI/2)+v;for(let $=0,tt=G.length;$<tt;$++){let ot=st(G[$],W[$],Z);pt(ot.x,ot.y,h+L)}for(let $=0,tt=T.length;$<tt;$++){let ot=T[$];z=q[$];for(let Mt=0,dt=ot.length;Mt<dt;Mt++){let bt=st(ot[Mt],z[Mt],Z);y?pt(bt.x,bt.y+E[u-1].y,E[u-1].x+L):pt(bt.x,bt.y,h+L)}}}O(),at();function O(){let C=s.length/3;if(f){let I=0,L=Q*I;for(let Z=0;Z<B;Z++){let $=K[Z];ct($[2]+L,$[1]+L,$[0]+L)}I=u+m*2,L=Q*I;for(let Z=0;Z<B;Z++){let $=K[Z];ct($[0]+L,$[1]+L,$[2]+L)}}else{for(let I=0;I<B;I++){let L=K[I];ct(L[2],L[1],L[0])}for(let I=0;I<B;I++){let L=K[I];ct(L[0]+Q*u,L[1]+Q*u,L[2]+Q*u)}}n.addGroup(C,s.length/3-C,0)}function at(){let C=s.length/3,I=0;j(G,I),I+=G.length;for(let L=0,Z=T.length;L<Z;L++){let $=T[L];j($,I),I+=$.length}n.addGroup(C,s.length/3-C,1)}function j(C,I){let L=C.length;for(;--L>=0;){let Z=L,$=L-1;$<0&&($=C.length-1);for(let tt=0,ot=u+m*2;tt<ot;tt++){let Mt=Q*tt,dt=Q*(tt+1),bt=I+Z+Mt,Y=I+$+Mt,Bt=I+$+dt,Nt=I+Z+dt;mt(bt,Y,Bt,Nt)}}}function pt(C,I,L){l.push(C),l.push(I),l.push(L)}function ct(C,I,L){et(C),et(I),et(L);let Z=s.length/3,$=x.generateTopUV(n,s,Z-3,Z-2,Z-1);rt($[0]),rt($[1]),rt($[2])}function mt(C,I,L,Z){et(C),et(I),et(Z),et(I),et(L),et(Z);let $=s.length/3,tt=x.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);rt(tt[0]),rt(tt[1]),rt(tt[3]),rt(tt[1]),rt(tt[2]),rt(tt[3])}function et(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function rt(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return D0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,t.options)}},L0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-h),new Tt(f,1-d),new Tt(v,1-g)]:[new Tt(a,1-l),new Tt(u,1-h),new Tt(p,1-d),new Tt(m,1-g)]}};function D0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class i extends El{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ts=class i extends De{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new J,f=new Tt,p=new J,d=new J,v=new J,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let x=0;x<=e;x++){let E=n+x*u*s,y=Math.sin(E),w=Math.cos(E);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*y,h.y=t[S].y,h.z=t[S].x*w,o.push(h.x,h.y,h.z),f.x=x/e,f.y=S/(t.length-1),a.push(f.x,f.y);let _=l[3*S+0]*y,M=l[3*S+1],A=l[3*S+0]*w;c.push(_,M,A)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){let y=E+x*t.length,w=y,S=y+t.length,_=y+t.length+1,M=y+1;r.push(w,S,M),r.push(_,M,S)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var tn=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],d=[],v=[],m=[];for(let g=0;g<u;g++){let x=g*f-o;for(let E=0;E<c;E++){let y=E*h-r;d.push(y,-x,0),v.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let E=x+c*g,y=x+c*(g+1),w=x+1+c*(g+1),S=x+1+c*g;p.push(E,y,S),p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ai=class i extends De{constructor(t=new Ue([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function c(u){let h=s.length/3,f=u.extractPoints(e),p=f.shape,d=f.holes;Di.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let x=d[m];Di.isClockWise(x)===!0&&(d[m]=x.reverse())}let v=Di.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let x=d[m];p=p.concat(x)}for(let m=0,g=p.length;m<g;m++){let x=p[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],E=x[0]+h,y=x[1]+h,w=x[2]+h;n.push(E,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return N0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function N0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var qe=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new J,f=new J,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],E=g/n,y=o+E*a,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let A=M/e,b=s+A*r;h.x=-S*Math.cos(b),h.y=w,h.z=S*Math.sin(b),d.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+_,1-E),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let E=u[g][x+1],y=u[g][x],w=u[g+1][x],S=u[g+1][x+1];(g!==0||o>0)&&p.push(E,y,S),(g!==n-1||l<Math.PI)&&p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new J,p=new J,d=new J;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(x),p.y=(t+e*Math.cos(m))*Math.sin(x),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),d.subVectors(p,f).normalize(),u.push(d.x,d.y,d.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,x,y),l.push(x,E,y)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ni=class i extends De{constructor(t=new ko(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,l=new J,c=new Tt,u=new J,h=[],f=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function v(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),x(),g()}function m(E){u=t.getPointAt(E/e,u);let y=o.normals[E],w=o.binormals[E];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,M=Math.sin(_),A=-Math.cos(_);l.x=A*y.x+M*w.x,l.y=A*y.y+M*w.y,l.z=A*y.z+M*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let y=1;y<=s;y++){let w=(s+1)*(E-1)+(y-1),S=(s+1)*E+(y-1),_=(s+1)*E+y,M=(s+1)*(E-1)+y;d.push(w,S,M),d.push(S,_,M)}}function x(){for(let E=0;E<=e;E++)for(let y=0;y<=s;y++)c.x=E/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Df(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function U0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Id={clone:Ys,merge:Dn},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pl=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-n;break;case Ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*n-e;break;case Ch:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,E=(-1-p)*m+(1.5+p)*v+.5*d,y=p*m-p*v;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+x*o[c+w]+E*o[l+w]+y*o[h+w];return r}},Dl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Nl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ul=class extends fs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*f+d*2,x=h[g],E=h[g+1],y=t*f+d*2,w=u[y],S=u[y+1],_=z0(n,e,x,w,s);r[d]=Ld(_,v,E,S,m)}return r}};function Ld(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function B0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function z0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ld(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=B0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;el(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let d=0;d!==n;++d){let v=e[h+d];if(v!==e[f+d]||v!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=gl;var ds=class extends ii{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Eo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="color";var Fl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="number";var Bl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wo=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ii{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Eo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="vector";var al={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Of(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Of(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Of(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new kl,Gr=class{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=new WeakMap,Hl=class extends Gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=al.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=vr.get(o);h===void 0&&(h=[],vr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Tr("img");function l(){u(),e&&e(this);let h=vr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}vr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),al.remove(`image:${t}`);let f=vr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(h)}vr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),al.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Xo=class extends Gr{constructor(t){super(t)}load(t,e,n,s){let r=new In,o=new Hl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Vr=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qo=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wh=new Fe,Ff=new J,Bf=new J,Yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ff),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nl=new J,il=new Qn,Pi=new J,Zo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nl,il,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(nl,il,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new J,zf=new Tt,kf=new Tt,Pn=class extends Zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,zf,kf),e.subVectors(kf,zf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nh=class extends Yo{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends Vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Jo=class extends Zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uh=class extends Yo{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mr=-90,Sr=1,Xr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Gl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gu="\\[\\]\\.:\\/",k0=new RegExp("["+gu+"]","g"),_u="[^"+gu+"]",H0="[^"+gu.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",_u),V0=/(WCOD+)?/.source.replace("WCOD",H0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),X0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),q0=new RegExp("^"+G0+V0+W0+X0+"$"),Y0=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],Oh=class{constructor(t,e,n){let s=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(t){let e=q0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(n)||sl.includes(e.objectIndex)||sl.includes(s)||sl.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Oh;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E1=new Float32Array(1);var Hf=new Fe,Ko=class{constructor(t,e,n=0,s=1/0){this.ray=new Ki(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hf),this}intersectObject(t,e=!0,n=[]){return Fh(t,this,n,e),n.sort(Gf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fh(t[s],this,n,e);return n.sort(Gf),n}};function Gf(i,t){return i.distance-t.distance}function Fh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fh(r[o],t,e,!0)}}var ms=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Bh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var jo=class extends yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function xu(i,t,e,n){let s=Z0(n);switch(e){case su:return i*t;case Yl:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case vs:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case Ei:return i*t*4/s.components*s.byteLength;case Jl:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case Ql:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:case oa:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ec:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(i){switch(i){case Wn:case tu:return{byteLength:1,components:1};case Zr:case eu:case bi:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Si:case Wl:case zn:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ep(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Q0(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let v=f[p],m=f[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let m=f[d];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ANISOTROPY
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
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
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Ex=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:fg,iridescence_fragment:dg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:xg,color_fragment:yg,color_pars_fragment:vg,color_pars_vertex:Mg,color_vertex:Sg,common:bg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Pg,envmap_fragment:Ig,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:Xg,envmap_vertex:Ug,fog_vertex:Og,fog_pars_vertex:Fg,fog_fragment:Bg,fog_pars_fragment:zg,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Zg,lights_phong_pars_fragment:$g,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:t_,lightprobes_pars_fragment:e_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:o_,map_pars_fragment:a_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:f_,morphcolor_vertex:d_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:__,normal_fragment_maps:x_,normal_pars_fragment:y_,normal_pars_vertex:v_,normal_vertex:M_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:T_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:L_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:O_,shadowmap_vertex:F_,shadowmask_pars_fragment:B_,skinbase_vertex:z_,skinning_pars_vertex:k_,skinning_vertex:H_,skinnormal_vertex:G_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:Z_,uv_pars_fragment:$_,uv_pars_vertex:J_,uv_vertex:K_,worldpos_vertex:j_,background_vert:Q_,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distance_vert:ax,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:fx,meshbasic_vert:dx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:_x,meshmatcap_frag:xx,meshnormal_vert:yx,meshnormal_frag:vx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:bx,meshphysical_frag:Ex,meshtoon_vert:wx,meshtoon_frag:Tx,points_vert:Ax,points_frag:Rx,shadow_vert:Cx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:Lx},ua=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Vs});r.uniforms.tEquirect.value=e;let o=new ke(s,r),a=e.minFilter;return e.minFilter===Xs&&(e.minFilter=pn),new Xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new ke(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===es||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lc(i,t,e){return new ua(i,{minFilter:Xs,generateMipmaps:t,type:bi,colorSpace:wo,depthBuffer:e})}function Jr(i,t,e){return new li({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Tn,blending:Vs,depthTest:!1,depthWrite:!1})}function Nd(i){return Jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ud(i){return Jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,Od=256,Nx=512,Mu=class{constructor(t){this._cubeMapGenerator=new Ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(la(6/r),16),Dx),a=Math.min(2*o,Od),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Lc(o,!1,!1),n.texture.minFilter=pn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ux());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===es||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(la(s),Od),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ux(){return Jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var jt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Hi={basic:{uniforms:Dn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Dn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Dn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Dn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Dn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new oe(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Dn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Dn([jt.points,jt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Dn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Dn([jt.common,jt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Dn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Dn([jt.sprite,jt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Dn([jt.common,jt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Dn([jt.lights,jt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Hi.physical={uniforms:Dn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Cc={r:0,b:0,g:0},Ox=new Fe,np=new Me;np.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t,e,n,s,r){let o=new oe(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,d=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===es||_===ys||_===ta||_===ea)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,_=p.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(w,_));let M=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;d===null&&(d=new Mu(i)),_.renderTarget=d.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(w){let S=!1,_=v(w);_===null?E(o,a):_&&_.isColor&&(E(_,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,S){let _=v(S);_&&_.isCubeTexture?(c===void 0&&(c=new ke(new He(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Ys(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==We,(u!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ke(new tn(2,2),new li({name:"BackgroundMaterial",uniforms:Ys(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(_.colorSpace)!==We,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,S){w.getRGB(Cc,mu(i)),e.buffers.color.setClear(Cc.r,Cc.g,Cc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:g,addToRenderList:x,dispose:y}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(T,U,D,k,G){let st=!1,Q=h(T,k,D,U);r!==Q&&(r=Q,c(r.object)),st=p(T,k,D,G),st&&d(T,k,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,y(T,U,D,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function h(T,U,D,k){let G=k.wireframe===!0,st=n[U.id];st===void 0&&(st={},n[U.id]=st);let Q=T.isInstancedMesh===!0?T.id:0,X=st[Q];X===void 0&&(X={},st[Q]=X);let W=X[D.id];W===void 0&&(W={},X[D.id]=W);let q=W[G];return q===void 0&&(q=f(l()),W[G]=q),q}function f(T){let U=[],D=[],k=[];for(let G=0;G<e;G++)U[G]=0,D[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:k,object:T,attributes:{},index:null}}function p(T,U,D,k){let G=r.attributes,st=U.attributes,Q=0,X=D.getAttributes();for(let W in X)if(X[W].location>=0){let z=G[W],H=st[W];if(H===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),z===void 0||z.attribute!==H||H&&z.data!==H.data)return!0;Q++}return r.attributesNum!==Q||r.index!==k}function d(T,U,D,k){let G={},st=U.attributes,Q=0,X=D.getAttributes();for(let W in X)if(X[W].location>=0){let z=st[W];z===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));let H={};H.attribute=z,z&&z.data&&(H.data=z.data),G[W]=H,Q++}r.attributes=G,r.attributesNum=Q,r.index=k}function v(){let T=r.newAttributes;for(let U=0,D=T.length;U<D;U++)T[U]=0}function m(T){g(T,0)}function g(T,U){let D=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;D[T]=1,k[T]===0&&(i.enableVertexAttribArray(T),k[T]=1),G[T]!==U&&(i.vertexAttribDivisor(T,U),G[T]=U)}function x(){let T=r.newAttributes,U=r.enabledAttributes;for(let D=0,k=U.length;D<k;D++)U[D]!==T[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function E(T,U,D,k,G,st,Q){Q===!0?i.vertexAttribIPointer(T,U,D,G,st):i.vertexAttribPointer(T,U,D,k,G,st)}function y(T,U,D,k){v();let G=k.attributes,st=D.getAttributes(),Q=U.defaultAttributeValues;for(let X in st){let W=st[X];if(W.location>=0){let q=G[X];if(q===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let z=q.normalized,H=q.itemSize,K=t.get(q);if(K===void 0)continue;let B=K.buffer,N=K.type,O=K.bytesPerElement,at=N===i.INT||N===i.UNSIGNED_INT||q.gpuType===Wl;if(q.isInterleavedBufferAttribute){let j=q.data,pt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ct=q.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt,j.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let mt=0;mt<W.locationSize;mt++)E(W.location+mt,H/W.locationSize,N,z,pt*O,(ct+H/W.locationSize*mt)*O,at)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)g(W.location+j,q.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<W.locationSize;j++)m(W.location+j);i.bindBuffer(i.ARRAY_BUFFER,B);for(let j=0;j<W.locationSize;j++)E(W.location+j,H/W.locationSize,N,z,H*O,H/W.locationSize*j*O,at)}}else if(Q!==void 0){let z=Q[X];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(W.location,z);break;case 3:i.vertexAttrib3fv(W.location,z);break;case 4:i.vertexAttrib4fv(W.location,z);break;default:i.vertexAttrib1fv(W.location,z)}}}}x()}function w(){A();for(let T in n){let U=n[T];for(let D in U){let k=U[D];for(let G in k){let st=k[G];for(let Q in st)u(st[Q].object),delete st[Q];delete k[G]}}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let U=n[T.id];for(let D in U){let k=U[D];for(let G in k){let st=k[G];for(let Q in st)u(st[Q].object),delete st[Q];delete k[G]}}delete n[T.id]}function _(T){for(let U in n){let D=n[U];for(let k in D){let G=D[k];if(G[T.id]===void 0)continue;let st=G[T.id];for(let Q in st)u(st[Q].object),delete st[Q];delete G[T.id]}}}function M(T){for(let U in n){let D=n[U],k=T.isInstancedMesh===!0?T.id:0,G=D[k];if(G!==void 0){for(let st in G){let Q=G[st];for(let X in Q)u(Q[X].object),delete Q[X];delete G[st]}delete D[k],Object.keys(D).length===0&&delete n[U]}}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function zx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ei&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Wn&&_!==zn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(pe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Hx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bn,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let d=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,E=x*4,y=g.clippingState||null;l.value=y,y=u(d,f,E,p);for(let w=0;w!==E;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,d){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=p+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=p;E!==v;++E,y+=4)o.copy(h[E]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Fd=256,Gx=3,Vx=20,ip=256,sp=16,Wx=3,Xx=new J,qx=new oe,Dc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(qx));let m=new Xr(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,la(t))}_fromTexture(t,e){t.mapping===es||t.mapping===ys?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lc(t,!1,!1),n=Math.log2(t)-Gx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Zx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Yx(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function Zx(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function $x(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function Jx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ta||p===ea)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new ua(d.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===ta||p===ea,v=p===es||p===ys;if(d||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Dc(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return d&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Dc(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,p){return p===ta?f.mapping=es:p===ea&&(f.mapping=ys),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Kx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Li("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(d){let v=d.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,E=m.count>=65535?Nr:Dr,y=new E(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,A=0;M<x;M+=3){let b=_[M+0],T=_[M+1],U=_[M+2];w[A++]=b,w[A++]=T,w[A++]=T,w[A++]=U,w[A++]=U,w[A++]=b}}else{g=m.version;for(let _=0,M=0;_<x;_+=3){let A=_+0,b=_+1,T=_+2;w[M++]=A,w[M++]=b,w[M++]=b,w[M++]=T,w[M++]=T,w[M++]=A}}y.version=g;let S=r.get(d);S&&t.remove(S),r.set(d,y)}function f(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function Qx(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*o,p),e.update(f,n,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ty(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ey(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;p===!0&&(E=1),d===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*h),_=new Ro(S,y,w,h);_.type=zn,_.needsUpdate=!0;let M=E*4;for(let b=0;b<h;b++){let T=m[b],U=g[b],D=x[b],k=y*w*4*b;for(let G=0;G<T.count;G++){let st=G*M;p===!0&&(s.fromBufferAttribute(T,G),S[k+st+0]=s.x,S[k+st+1]=s.y,S[k+st+2]=s.z,S[k+st+3]=0),d===!0&&(s.fromBufferAttribute(U,G),S[k+st+4]=s.x,S[k+st+5]=s.y,S[k+st+6]=s.z,S[k+st+7]=0),v===!0&&(s.fromBufferAttribute(D,G),S[k+st+8]=s.x,S[k+st+9]=s.y,S[k+st+10]=s.z,S[k+st+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new Tt(y,w)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ny(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var iy={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function sy(i,t,e,n,s,r){let o=new ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new De;u.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ce([0,2,0,0,2,0],2));let h=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ke(u,h),p=new Jo(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,x=null,E=[],y=!1,w=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let M=0;M<E.length;M++){let A=E[M];A.setSize&&A.setSize(S,_)}},this.setEffects=function(S){E=S,y=E.length>0&&E[0].isRenderPass===!0;let _=o.width,M=o.height;E.length>0&&a===null&&(a=new ti(_,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new ti(_,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&E.some(b=>b.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new ji(_,M),r===!0&&(c.format=zi,c.type=qs)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let b=0;b<E.length;b++){let T=E[b];T.setSize&&T.setSize(_,M),A&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===Bi&&E.length===0)return!1;if(x=_,_!==null){let M=_.width,A=_.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Bi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),M=(_-w)/1e3;w=_;let A=o,b=a;for(let T=0;T<E.length;T++){let U=E[T];U.enabled!==!1&&(U.render(S,b,A,M),U.needsSwap!==!1&&(A=b,b=b===a?l:a))}if(d!==S.outputColorSpace||v!==S.toneMapping){d=S.outputColorSpace,v=S.toneMapping,h.defines={},Ie.getTransfer(d)===We&&(h.defines.SRGB_TRANSFER="");let T=iy[v];T&&(h.defines[T]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(x),S.render(f,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var rp=new In,op=new ji(1,1),ap=new No(1),lp=new Ro,cp=new yl,hp=new Do,Bd=[],zd=[],kd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);function Kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uc(i,t){let e=zd[t];e===void 0&&(e=new Int32Array(t),zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Gd.set(n),i.uniformMatrix2fv(this.addr,!1,Gd),_n(e,n)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Hd.set(n),i.uniformMatrix3fv(this.addr,!1,Hd),_n(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),_n(e,n)}}function fy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Oc(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(op):r=rp,e.setTexture2D(t||r,s)}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cp,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(ap):r=hp,e.setTextureCube(t||r,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lp,s)}function Ey(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return _y;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return by}}function wy(i,t){i.uniform1fv(this.addr,t)}function Ty(i,t){let e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ay(i,t){let e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ry(i,t){let e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function Cy(i,t){let e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Py(i,t){let e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Iy(i,t){let e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ly(i,t){i.uniform1iv(this.addr,t)}function Dy(i,t){i.uniform2iv(this.addr,t)}function Ny(i,t){i.uniform3iv(this.addr,t)}function Uy(i,t){i.uniform4iv(this.addr,t)}function Oy(i,t){i.uniform1uiv(this.addr,t)}function Fy(i,t){i.uniform2uiv(this.addr,t)}function By(i,t){i.uniform3uiv(this.addr,t)}function zy(i,t){i.uniform4uiv(this.addr,t)}function ky(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oc(op):o=rp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cp,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oc(ap):o=hp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Vy(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lp,r[o])}function Wy(i){switch(i){case 5126:return wy;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Oy;case 36294:return Fy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Vy}}var Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}},bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function Xy(i,t,e){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),o=yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vd(e,c===void 0?new Su(a,i,t):new bu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Eu(a),Vd(e,h)),e=h}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qy=37297,Yy=0;function Zy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xd=new Me;function $y(i){Ie._getMatrix(Xd,Ie.workingColorSpace,i);let t=`mat3( ${Xd.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case To:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Zy(i.getShaderSource(t),a)}else return r}function Jy(i,t){let e=$y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[Xh]:"Linear",[qh]:"Reinhard",[Yh]:"Cineon",[Zh]:"ACESFilmic",[Jh]:"AgX",[Kh]:"Neutral",[$h]:"Custom"};function jy(i,t){let e=Ky[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pc=new J;function Qy(){Ie.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ha(i){return i!==""}function Yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(iv,sv)}function sv(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wu(e)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(i){return i.replace(rv,ov)}function ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var av={[Gs]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function lv(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[ys]:"ENVMAP_MODE_REFRACTION"};function hv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[Wh]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function dv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hv(e),h=fv(e),f=tv(e),p=ev(r),d=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(v=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Jy("linearToOutputTexel",e.outputColorSpace),Qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=wu(o),o=Yd(o,e),o=Zd(o,e),a=wu(a),a=Yd(a,e),a=Zd(a,e),o=$d(o),a=$d(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+o,E=g+m+a,y=Wd(s,s.VERTEX_SHADER,x),w=Wd(s,s.FRAGMENT_SHADER,E);s.attachShader(d,y),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(b){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(w)||"",k=T.trim(),G=U.trim(),st=D.trim(),Q=!0,X=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,w);else{let W=qd(s,y,"vertex"),q=qd(s,w,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+k+`
`+W+`
`+q)}else k!==""?pe("WebGLProgram: Program Info Log:",k):(G===""||st==="")&&(X=!1);X&&(b.diagnostics={runnable:Q,programLog:k,vertexShader:{log:G,prefix:v},fragmentShader:{log:st,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new $r(s,d),M=nv(s,d)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,qy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yy++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=w,this}var pv=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Au(t),e.set(t,n)),n}},Au=class{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}};function mv(i){return i===vs||i===oa||i===aa}function gv(i,t,e,n,s,r){let o=new Pr,a=new Tu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,M,A,b,T,U){let D=b.fog,k=T.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,st=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=t.get(_.envMap||G,st),X=f[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&pe("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,z=q!==void 0?q.length:0,H=0;k.morphAttributes.position!==void 0&&(H=1),k.morphAttributes.normal!==void 0&&(H=2),k.morphAttributes.color!==void 0&&(H=3);let K,B,N,O;if(X){let Xt=Hi[X];K=Xt.vertexShader,B=Xt.fragmentShader}else{K=_.vertexShader,B=_.fragmentShader;let Xt=a.getVertexShaderStage(_),be=a.getFragmentShaderStage(_);a.update(_,Xt,be),N=Xt.id,O=be.id}let at=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),pt=T.isInstancedMesh===!0,ct=T.isBatchedMesh===!0,mt=!!_.map,et=!!_.matcap,rt=!!Q,C=rt&&Q.isPMREMTexture===!0,I=!!_.aoMap,L=!!_.lightMap,Z=!!_.bumpMap&&_.wireframe===!1,$=!!_.normalMap,tt=!!_.displacementMap,ot=!!_.emissiveMap,Mt=!!_.metalnessMap,dt=!!_.roughnessMap,bt=_.anisotropy>0,Y=_.clearcoat>0,Bt=_.diffuseRoughness>0,Nt=_.dispersion>0,se=_.retroreflectivity>0,Ot=_.iridescence>0,Ee=_.sheen>0,ne=_.transmission>0,ue=bt&&!!_.anisotropyMap,V=Y&&!!_.clearcoatMap,R=Y&&!!_.clearcoatNormalMap,_t=Y&&!!_.clearcoatRoughnessMap,Pt=Bt&&!!_.diffuseRoughnessMap,Ct=Ot&&!!_.iridescenceMap,Lt=Ot&&!!_.iridescenceThicknessMap,Ht=Ee&&!!_.sheenColorMap,At=Ee&&!!_.sheenRoughnessMap,Et=!!_.specularMap,Gt=!!_.specularColorMap,Jt=!!_.specularIntensityMap,nt=ne&&!!_.transmissionMap,wt=ne&&!!_.thicknessMap,Dt=!!_.gradientMap,kt=!!_.alphaMap,Yt=_.alphaTest>0,Zt=!!_.alphaHash,ae=!!_.extensions,Ut=Bi;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let te=C?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,re={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:K,fragmentShader:B,defines:_.defines,customVertexShaderID:N,customFragmentShaderID:O,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ct,batchingColor:ct&&T._colorsTexture!==null,instancing:pt,instancingColor:pt&&T.instanceColor!==null,instancingMorph:pt&&T.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:mt,matcap:et,envMap:rt,envMapMode:rt&&Q.mapping,envMapPMREM:C,envMapMaxLod:C?te.length-1:null,envMapSize:C?te[0].width:null,aoMap:I,lightMap:L,bumpMap:Z,normalMap:$,displacementMap:tt,emissiveMap:ot,normalMapObjectSpace:$&&_.normalMapType===pd,normalMapTangentSpace:$&&_.normalMapType===Ac,packedNormalMap:$&&_.normalMapType===Ac&&mv(_.normalMap.format),metalnessMap:Mt,roughnessMap:dt,anisotropy:bt,anisotropyMap:ue,clearcoat:Y,clearcoatMap:V,clearcoatNormalMap:R,clearcoatRoughnessMap:_t,diffuseRoughness:Bt,diffuseRoughnessMap:Pt,dispersion:Nt,retroreflection:se,iridescence:Ot,iridescenceMap:Ct,iridescenceThicknessMap:Lt,sheen:Ee,sheenColorMap:Ht,sheenRoughnessMap:At,specularMap:Et,specularColorMap:Gt,specularIntensityMap:Jt,transmission:ne,transmissionMap:nt,thicknessMap:wt,gradientMap:Dt,opaque:_.transparent===!1&&_.blending===Yr&&_.alphaToCoverage===!1,alphaMap:kt,alphaTest:Yt,alphaHash:Zt,combine:_.combine,mapUv:mt&&p(_.map.channel),aoMapUv:I&&p(_.aoMap.channel),lightMapUv:L&&p(_.lightMap.channel),bumpMapUv:Z&&p(_.bumpMap.channel),normalMapUv:$&&p(_.normalMap.channel),displacementMapUv:tt&&p(_.displacementMap.channel),emissiveMapUv:ot&&p(_.emissiveMap.channel),metalnessMapUv:Mt&&p(_.metalnessMap.channel),roughnessMapUv:dt&&p(_.roughnessMap.channel),anisotropyMapUv:ue&&p(_.anisotropyMap.channel),clearcoatMapUv:V&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:At&&p(_.sheenRoughnessMap.channel),specularMapUv:Et&&p(_.specularMap.channel),specularColorMapUv:Gt&&p(_.specularColorMap.channel),specularIntensityMapUv:Jt&&p(_.specularIntensityMap.channel),transmissionMapUv:nt&&p(_.transmissionMap.channel),thicknessMapUv:wt&&p(_.thicknessMap.channel),alphaMapUv:kt&&p(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&($||bt),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!k.attributes.uv&&(mt||kt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&$===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:H,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:mt&&_.map.isVideoTexture===!0&&Ie.getTransfer(_.map.colorSpace)===We,decodeVideoTextureEmissive:ot&&_.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(_.emissiveMap.colorSpace)===We,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Re,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let M=f[_.type],A;if(M){let b=Hi[M];A=Id.clone(b.uniforms)}else A=_.uniforms;return A}function E(_,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new dv(i,M,_,s),c.push(A),u.set(M,A)),A}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function _v(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,v,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=d,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,p,d,v,m,g,x){x.reversedDepth===!0&&(m=-m);let E=a(f,p,d,v,m,g);d.transmission>0?n.push(E):d.transparent===!0?s.push(E):e.push(E)}function c(f,p,d,v,m,g){let x=a(f,p,d,v,m,g);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function u(f,p){e.length>1&&e.sort(f||xv),n.length>1&&n.sort(p||Kd),s.length>1&&s.sort(p||Kd)}function h(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function yv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jd,i.set(n,[o])):s>=r.length?(o=new jd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new oe};break;case"SpotLight":e={position:new J,direction:new J,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function Mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sv=0;function bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ev(i){let t=new vv,e=Mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Fe,o=new Fe;function a(c){let u=0,h=0,f=0,p=0,d=0,v=0,m=0,g=0,x=0,E=0,y=0,w=0,S=0,_=0,M=0,A=0;c.sort(bv);for(let T=0,U=c.length;T<U;T++){let D=c[T],k=D.color,G=D.intensity,st=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vs?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*G,h+=k.g*G,f+=k.b*G;else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,q=e.get(D);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[d]=q,n.sunShadowMap[d]=Q;let z=W.getViewportCount();for(let H=0;H<z;H++)n.sunShadowMatrix[v+H]=W.getMatrix(H),n.sunShadowCascade[v+H]=W._cascadeData[H];v+=z,d++}n.sun[p]=X,p++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,q=e.get(D);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=X,m++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(k).multiplyScalar(G),X.distance=st,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;let W=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,W.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=W.matrix,D.castShadow){let q=e.get(D);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=Q,_++}x++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(k).multiplyScalar(G),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=X,E++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let W=D.shadow,q=e.get(D);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=X,g++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(G),X.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[y]=X,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==E||b.hemiLength!==y||b.numSunShadows!==d||b.numDirectionalShadows!==w||b.numPointShadows!==S||b.numSpotShadows!==_||b.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=x,b.rectAreaLength=E,b.hemiLength=y,b.numSunShadows=d,b.numDirectionalShadows=w,b.numPointShadows=S,b.numSpotShadows=_,b.numSpotMaps=M,n.version=Sv++)}function l(c,u){let h=0,f=0,p=0,d=0,v=0,m=0,g=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let y=c[x];if(y.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Qd(i){let t=new Ev(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qd(i),t.set(s,[a])):r>=o.length?(a=new Qd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`,Rv=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Cv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],tp=new Fe,ca=new J,vu=new J;function Pv(i,t,e){let n=new us,s=new Tt,r=new Tt,o=new Ye,a=new Pl,l=new Il,c={},u=e.maxTextureSize,h={[xs]:Tn,[Tn]:xs,[Re]:Re},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Tv,fragmentShader:Av}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new De;d.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let g=this.type;this.render=function(S,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Xf&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let A=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Vs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=S.length;k<G;k++){let st=S[k],Q=st.shadow;if(Q===void 0){pe("WebGLShadowMap:",st,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let X=Q.getFrameExtents();s.multiply(X),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,Q.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=W,Q.map===null||D===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===qr){if(st.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new ti(s.x,s.y,{format:vs,type:bi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),Q.map.texture.name=st.name+".shadowMap",Q.map.depthTexture=new ji(s.x,s.y,zn),Q.map.depthTexture.name=st.name+".shadowMapDepth",Q.map.depthTexture.format=Ni,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=rn,Q.map.depthTexture.magFilter=rn}else st.isPointLight?(Q.map=new ua(s.x),Q.map.depthTexture=new No(s.x,Si)):(Q.map=new ti(s.x,s.y),Q.map.depthTexture=new ji(s.x,s.y,Si)),Q.map.depthTexture.name=st.name+".shadowMap",Q.map.depthTexture.format=Ni,this.type===Gs?(Q.map.depthTexture.compareFunction=W?au:ou,Q.map.depthTexture.minFilter=pn,Q.map.depthTexture.magFilter=pn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=rn,Q.map.depthTexture.magFilter=rn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let q=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();st.isPointLight!==!0&&Q.updateMatrices(st,M);let z=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:M.layers;for(let H=0;H<q;H++){let K=Q.getCamera(H);if(st.isPointLight){let B=Q.camera,N=Q.matrix,O=st.distance||B.far;O!==B.far&&(B.far=O,B.updateProjectionMatrix()),ca.setFromMatrixPosition(st.matrixWorld),B.position.copy(ca),vu.copy(B.position),vu.add(Rv[H]),B.up.copy(Cv[H]),B.lookAt(vu),B.updateMatrixWorld(),N.makeTranslation(-ca.x,-ca.y,-ca.z),tp.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(tp,B.coordinateSystem,B.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,H),i.clear();else{H===0&&(i.setRenderTarget(Q.map),i.clear());let B=Q.getViewport(H);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),U.viewport(o)}n=Q.getFrustum(H),y(_,M,K,st,z,this.type)}Q.isPointLightShadow!==!0&&this.type===qr&&x(Q,M),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,b,T)};function x(S,_){let M=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new ti(s.x,s.y,{format:vs,type:bi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,M,p,v,null)}function E(S,_,M,A){let b=null,T=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)b=T;else if(b=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=b.uuid,D=_.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let G=k[D];G===void 0&&(G=b.clone(),k[D]=G,_.addEventListener("dispose",w)),b=G}if(b.visible=_.visible,b.wireframe=_.wireframe,A===qr?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:h[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=M}return b}function y(S,_,M,A,b,T){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===qr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let k=t.update(S),G=S.material;if(Array.isArray(G)){let st=k.groups;for(let Q=0,X=st.length;Q<X;Q++){let W=st[Q],q=G[W.materialIndex];if(q&&q.visible){let z=E(S,q,A,T);S.onBeforeShadow(i,S,_,M,k,z,W),i.renderBufferDirect(M,null,k,z,S,W),S.onAfterShadow(i,S,_,M,k,z,W)}}}else if(G.visible){let st=E(S,G,A,T);S.onBeforeShadow(i,S,_,M,k,st,null),i.renderBufferDirect(M,null,k,st,S,null),S.onAfterShadow(i,S,_,M,k,st,null)}}let D=S.children;for(let k=0,G=D.length;k<G;k++)y(D[k],_,M,A,b,T)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let A=c[M],b=S.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function Iv(i,t){function e(){let nt=!1,wt=new Ye,Dt=null,kt=new Ye(0,0,0,0);return{setMask:function(Yt){Dt!==Yt&&!nt&&(i.colorMask(Yt,Yt,Yt,Yt),Dt=Yt)},setLocked:function(Yt){nt=Yt},setClear:function(Yt,Zt,ae,Ut,te){te===!0&&(Yt*=Ut,Zt*=Ut,ae*=Ut),wt.set(Yt,Zt,ae,Ut),kt.equals(wt)===!1&&(i.clearColor(Yt,Zt,ae,Ut),kt.copy(wt))},reset:function(){nt=!1,Dt=null,kt.set(-1,0,0,0)}}}function n(){let nt=!1,wt=!1,Dt=null,kt=null,Yt=null;return{setReversed:function(Zt){if(wt!==Zt){let ae=t.get("EXT_clip_control");Zt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),wt=Zt;let Ut=Yt;Yt=null,this.setClear(Ut)}},getReversed:function(){return wt},setTest:function(Zt){Zt?j(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Zt){Dt!==Zt&&!nt&&(i.depthMask(Zt),Dt=Zt)},setFunc:function(Zt){if(wt&&(Zt=Ed[Zt]),kt!==Zt){switch(Zt){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=Zt}},setLocked:function(Zt){nt=Zt},setClear:function(Zt){Yt!==Zt&&(Yt=Zt,wt&&(Zt=1-Zt),i.clearDepth(Zt))},reset:function(){nt=!1,Dt=null,kt=null,Yt=null,wt=!1}}}function s(){let nt=!1,wt=null,Dt=null,kt=null,Yt=null,Zt=null,ae=null,Ut=null,te=null;return{setTest:function(re){nt||(re?j(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(re){wt!==re&&!nt&&(i.stencilMask(re),wt=re)},setFunc:function(re,Xt,be){(Dt!==re||kt!==Xt||Yt!==be)&&(i.stencilFunc(re,Xt,be),Dt=re,kt=Xt,Yt=be)},setOp:function(re,Xt,be){(Zt!==re||ae!==Xt||Ut!==be)&&(i.stencilOp(re,Xt,be),Zt=re,ae=Xt,Ut=be)},setLocked:function(re){nt=re},setClear:function(re){te!==re&&(i.clearStencil(re),te=re)},reset:function(){nt=!1,wt=null,Dt=null,kt=null,Yt=null,Zt=null,ae=null,Ut=null,te=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,d=[],v=null,m=!1,g=null,x=null,E=null,y=null,w=null,S=null,_=null,M=new oe(0,0,0),A=0,b=!1,T=null,U=null,D=null,k=null,G=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),Q=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Q=X>=2);let q=null,z={},H=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),B=new Ye().fromArray(H),N=new Ye().fromArray(K);function O(nt,wt,Dt,kt){let Yt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(nt,Zt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<Dt;ae++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(wt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Zt}let at={};at[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Er),$(!1),tt(zh),j(i.CULL_FACE),L(Vs);function j(nt){u[nt]!==!0&&(i.enable(nt),u[nt]=!0)}function pt(nt){u[nt]!==!1&&(i.disable(nt),u[nt]=!1)}function ct(nt,wt){return nt===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===wt&&f[i.READ_FRAMEBUFFER]===wt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,wt),f[i.DRAW_FRAMEBUFFER]=wt,f[i.READ_FRAMEBUFFER]=wt,!0):f[nt]===wt?!1:(i.bindFramebuffer(nt,wt),f[nt]=wt,!0)}function mt(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),f[nt]||null}function et(nt,wt){let Dt=d,kt=!1;if(nt){Dt=p.get(wt),Dt===void 0&&(Dt=[],p.set(wt,Dt));let Yt=nt.textures;if(Dt.length!==Yt.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,ae=Yt.length;Zt<ae;Zt++)Dt[Zt]=i.COLOR_ATTACHMENT0+Zt;Dt.length=Yt.length,kt=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Dt)}function rt(nt){return v!==nt?(i.useProgram(nt),v=nt,!0):!1}let C={[Ws]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};C[$f]=i.MIN,C[Jf]=i.MAX;let I={[Kf]:i.ZERO,[jf]:i.ONE,[Qf]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[ed]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(nt,wt,Dt,kt,Yt,Zt,ae,Ut,te,re){if(nt===Vs){m===!0&&(pt(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),nt!==qf){if(nt!==g||re!==b){if((x!==Ws||w!==Ws)&&(i.blendEquation(i.FUNC_ADD),x=Ws,w=Ws),re)switch(nt){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",nt);break}E=null,y=null,S=null,_=null,M.set(0,0,0),A=0,g=nt,b=re}return}Yt=Yt||wt,Zt=Zt||Dt,ae=ae||kt,(wt!==x||Yt!==w)&&(i.blendEquationSeparate(C[wt],C[Yt]),x=wt,w=Yt),(Dt!==E||kt!==y||Zt!==S||ae!==_)&&(i.blendFuncSeparate(I[Dt],I[kt],I[Zt],I[ae]),E=Dt,y=kt,S=Zt,_=ae),(Ut.equals(M)===!1||te!==A)&&(i.blendColor(Ut.r,Ut.g,Ut.b,te),M.copy(Ut),A=te),g=nt,b=!1}function Z(nt,wt){nt.side===Re?pt(i.CULL_FACE):j(i.CULL_FACE);let Dt=nt.side===Tn;wt&&(Dt=!Dt),$(Dt),nt.blending===Yr&&nt.transparent===!1?L(Vs):L(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let kt=nt.stencilWrite;a.setTest(kt),kt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),Mt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(nt){T!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),T=nt)}function tt(nt){nt!==Vf?(j(i.CULL_FACE),nt!==U&&(nt===zh?i.cullFace(i.BACK):nt===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),U=nt}function ot(nt){nt!==D&&(Q&&i.lineWidth(nt),D=nt)}function Mt(nt,wt,Dt){nt?(j(i.POLYGON_OFFSET_FILL),(k!==wt||G!==Dt)&&(k=wt,G=Dt,o.getReversed()&&(wt=-wt,Dt=-Dt),i.polygonOffset(wt,Dt))):pt(i.POLYGON_OFFSET_FILL)}function dt(nt){nt?j(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function bt(nt){nt===void 0&&(nt=i.TEXTURE0+st-1),q!==nt&&(i.activeTexture(nt),q=nt)}function Y(nt,wt,Dt){Dt===void 0&&(q===null?Dt=i.TEXTURE0+st-1:Dt=q);let kt=z[Dt];kt===void 0&&(kt={type:void 0,texture:void 0},z[Dt]=kt),(kt.type!==nt||kt.texture!==wt)&&(q!==Dt&&(i.activeTexture(Dt),q=Dt),i.bindTexture(nt,wt||at[nt]),kt.type=nt,kt.texture=wt)}function Bt(){let nt=z[q];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(nt){de("WebGLState:",nt)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(nt){de("WebGLState:",nt)}}function Ot(){try{i.texSubImage2D(...arguments)}catch(nt){de("WebGLState:",nt)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(nt){de("WebGLState:",nt)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){de("WebGLState:",nt)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){de("WebGLState:",nt)}}function V(){try{i.texStorage2D(...arguments)}catch(nt){de("WebGLState:",nt)}}function R(){try{i.texStorage3D(...arguments)}catch(nt){de("WebGLState:",nt)}}function _t(){try{i.texImage2D(...arguments)}catch(nt){de("WebGLState:",nt)}}function Pt(){try{i.texImage3D(...arguments)}catch(nt){de("WebGLState:",nt)}}function Ct(nt){return h[nt]!==void 0?h[nt]:i.getParameter(nt)}function Lt(nt,wt){h[nt]!==wt&&(i.pixelStorei(nt,wt),h[nt]=wt)}function Ht(nt){B.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),B.copy(nt))}function At(nt){N.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),N.copy(nt))}function Et(nt,wt){let Dt=c.get(wt);Dt===void 0&&(Dt=new WeakMap,c.set(wt,Dt));let kt=Dt.get(nt);kt===void 0&&(kt=i.getUniformBlockIndex(wt,nt.name),i.uniformBlockBinding(wt,kt,kt),Dt.set(nt,kt))}function Gt(nt,wt,Dt){let Yt=c.get(wt).get(nt);l[Yt]!==Dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Yt,Dt),l[Yt]=Dt)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,z={},f={},l={},p=new WeakMap,d=[],v=null,m=!1,g=null,x=null,E=null,y=null,w=null,S=null,_=null,M=new oe(0,0,0),A=0,b=!1,T=null,U=null,D=null,k=null,G=null,B.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:pt,bindFramebuffer:ct,getBoundFramebuffer:mt,drawBuffers:et,useProgram:rt,setBlending:L,setMaterial:Z,setFlipSided:$,setCullFace:tt,setLineWidth:ot,setPolygonOffset:Mt,setScissorTest:dt,activeTexture:bt,bindTexture:Y,unbindTexture:Bt,compressedTexImage2D:Nt,compressedTexImage3D:se,texImage2D:_t,texImage3D:Pt,pixelStorei:Lt,getParameter:Ct,updateUBOMapping:Et,uniformBlockBinding:Gt,texStorage2D:V,texStorage3D:R,texSubImage2D:Ot,texSubImage3D:Ee,compressedTexSubImage2D:ne,compressedTexSubImage3D:ue,scissor:Ht,viewport:At,reset:Jt}}function Lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,h=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(V=>d.delete(V)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(V,R){return m?new OffscreenCanvas(V,R):Tr("canvas")}function x(V,R,_t){let Pt=1,Ct=ue(V);if((Ct.width>_t||Ct.height>_t)&&(Pt=_t/Math.max(Ct.width,Ct.height)),Pt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Lt=Math.floor(Pt*Ct.width),Ht=Math.floor(Pt*Ct.height);f===void 0&&(f=g(Lt,Ht));let At=R?g(Lt,Ht):f;return At.width=Lt,At.height=Ht,At.getContext("2d").drawImage(V,0,0,Lt,Ht),pe("WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+Lt+"x"+Ht+")."),At}else return"data"in V&&pe("WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),V;return V}function E(V){return V.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:V.generateMipmaps}function y(V){i.generateMipmap(V)}function w(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(V,R,_t,Pt,Ct,Lt=!1){if(V!==null){if(i[V]!==void 0)return i[V];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Ht;Pt&&(Ht=t.get("EXT_texture_norm16"),Ht||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let At=R;if(R===i.RED&&(_t===i.FLOAT&&(At=i.R32F),_t===i.HALF_FLOAT&&(At=i.R16F),_t===i.UNSIGNED_BYTE&&(At=i.R8),_t===i.UNSIGNED_SHORT&&Ht&&(At=Ht.R16_EXT),_t===i.SHORT&&Ht&&(At=Ht.R16_SNORM_EXT)),R===i.RED_INTEGER&&(_t===i.UNSIGNED_BYTE&&(At=i.R8UI),_t===i.UNSIGNED_SHORT&&(At=i.R16UI),_t===i.UNSIGNED_INT&&(At=i.R32UI),_t===i.BYTE&&(At=i.R8I),_t===i.SHORT&&(At=i.R16I),_t===i.INT&&(At=i.R32I)),R===i.RG&&(_t===i.FLOAT&&(At=i.RG32F),_t===i.HALF_FLOAT&&(At=i.RG16F),_t===i.UNSIGNED_BYTE&&(At=i.RG8),_t===i.UNSIGNED_SHORT&&Ht&&(At=Ht.RG16_EXT),_t===i.SHORT&&Ht&&(At=Ht.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(_t===i.UNSIGNED_BYTE&&(At=i.RG8UI),_t===i.UNSIGNED_SHORT&&(At=i.RG16UI),_t===i.UNSIGNED_INT&&(At=i.RG32UI),_t===i.BYTE&&(At=i.RG8I),_t===i.SHORT&&(At=i.RG16I),_t===i.INT&&(At=i.RG32I)),R===i.RGB_INTEGER&&(_t===i.UNSIGNED_BYTE&&(At=i.RGB8UI),_t===i.UNSIGNED_SHORT&&(At=i.RGB16UI),_t===i.UNSIGNED_INT&&(At=i.RGB32UI),_t===i.BYTE&&(At=i.RGB8I),_t===i.SHORT&&(At=i.RGB16I),_t===i.INT&&(At=i.RGB32I)),R===i.RGBA_INTEGER&&(_t===i.UNSIGNED_BYTE&&(At=i.RGBA8UI),_t===i.UNSIGNED_SHORT&&(At=i.RGBA16UI),_t===i.UNSIGNED_INT&&(At=i.RGBA32UI),_t===i.BYTE&&(At=i.RGBA8I),_t===i.SHORT&&(At=i.RGBA16I),_t===i.INT&&(At=i.RGBA32I)),R===i.RGB&&(_t===i.UNSIGNED_SHORT&&Ht&&(At=Ht.RGB16_EXT),_t===i.SHORT&&Ht&&(At=Ht.RGB16_SNORM_EXT),_t===i.UNSIGNED_INT_5_9_9_9_REV&&(At=i.RGB9_E5),_t===i.UNSIGNED_INT_10F_11F_11F_REV&&(At=i.R11F_G11F_B10F)),R===i.RGBA){let Et=Lt?To:Ie.getTransfer(Ct);_t===i.FLOAT&&(At=i.RGBA32F),_t===i.HALF_FLOAT&&(At=i.RGBA16F),_t===i.UNSIGNED_BYTE&&(At=Et===We?i.SRGB8_ALPHA8:i.RGBA8),_t===i.UNSIGNED_SHORT&&Ht&&(At=Ht.RGBA16_EXT),_t===i.SHORT&&Ht&&(At=Ht.RGBA16_SNORM_EXT),_t===i.UNSIGNED_SHORT_4_4_4_4&&(At=i.RGBA4),_t===i.UNSIGNED_SHORT_5_5_5_1&&(At=i.RGB5_A1)}return(At===i.R16F||At===i.R32F||At===i.RG16F||At===i.RG32F||At===i.RGBA16F||At===i.RGBA32F)&&t.get("EXT_color_buffer_float"),At}function _(V,R){let _t;return V?R===null||R===Si||R===qs?_t=i.DEPTH24_STENCIL8:R===zn?_t=i.DEPTH32F_STENCIL8:R===Zr&&(_t=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Si||R===qs?_t=i.DEPTH_COMPONENT24:R===zn?_t=i.DEPTH_COMPONENT32F:R===Zr&&(_t=i.DEPTH_COMPONENT16),_t}function M(V,R){return E(V)===!0||V.isFramebufferTexture&&V.minFilter!==rn&&V.minFilter!==pn?Math.log2(Math.max(R.width,R.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?R.mipmaps.length:1}function A(V){let R=new WeakRef(V);n.get(V).__ref=R,d.add(R),v.register(V,R,R)}function b(V){let R=n.get(V).__ref;R!==void 0&&(d.delete(R),v.unregister(R))}function T(V){D(V.target)}function U(V){k(V.target)}function D(V){V.removeEventListener("dispose",T),b(V),st(V),V.isVideoTexture&&u.delete(V),V.isHTMLTexture&&h.delete(V)}function k(V){V.removeEventListener("dispose",U),b(V),X(V)}function G(){for(let V of d){let R=V.deref();R!==void 0&&(R.isRenderTarget===!0?k(R):D(R))}d.clear(),h.clear()}function st(V){let R=n.get(V);if(R.__webglInit===void 0)return;let _t=V.source,Pt=p.get(_t);if(Pt){let Ct=Pt[R.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&Q(V),Object.keys(Pt).length===0&&p.delete(_t)}n.remove(V)}function Q(V){let R=n.get(V);i.deleteTexture(R.__webglTexture);let _t=V.source,Pt=p.get(_t);delete Pt[R.__cacheKey],o.memory.textures--}function X(V){let R=n.get(V);R.__depthDisposeCallback&&R.__depthDisposeCallback();let _t=V.depthTexture;if(_t&&_t.renderTarget===V&&D(_t),V.isWebGLCubeRenderTarget)for(let Ct=0;Ct<6;Ct++){if(Array.isArray(R.__webglFramebuffer[Ct]))for(let Lt=0;Lt<R.__webglFramebuffer[Ct].length;Lt++)i.deleteFramebuffer(R.__webglFramebuffer[Ct][Lt]);else i.deleteFramebuffer(R.__webglFramebuffer[Ct]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let Ct=0;Ct<R.__webglFramebuffer.length;Ct++)i.deleteFramebuffer(R.__webglFramebuffer[Ct]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Ct=0;Ct<R.__webglColorRenderbuffer.length;Ct++)R.__webglColorRenderbuffer[Ct]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Ct]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Pt=V.textures;for(let Ct=0,Lt=Pt.length;Ct<Lt;Ct++){let Ht=n.get(Pt[Ct]);Ht.__webglTexture&&(i.deleteTexture(Ht.__webglTexture),o.memory.textures--),n.remove(Pt[Ct])}n.remove(V)}let W=0;function q(){W=0}function z(){return W}function H(V){W=V}function K(){let V=W;return V>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,V}function B(V){let R=[];return R.push(V.wrapS),R.push(V.wrapT),R.push(V.wrapR||0),R.push(V.magFilter),R.push(V.minFilter),R.push(V.anisotropy),R.push(V.internalFormat),R.push(V.format),R.push(V.type),R.push(V.generateMipmaps),R.push(V.mipmapsAutoUpdate),R.push(V.premultiplyAlpha),R.push(V.flipY),R.push(V.unpackAlignment),R.push(V.colorSpace),R.join()}function N(V,R){let _t=n.get(V);if(V.isVideoTexture&&Ee(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&_t.__version!==V.version){let Pt=V.image;if(Pt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{L(_t,V,R);return}}else V.isExternalTexture&&(_t.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture,i.TEXTURE0+R)}function O(V,R){let _t=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&_t.__version!==V.version){L(_t,V,R);return}else V.isExternalTexture&&(_t.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,_t.__webglTexture,i.TEXTURE0+R)}function at(V,R){let _t=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&_t.__version!==V.version){L(_t,V,R);return}e.bindTexture(i.TEXTURE_3D,_t.__webglTexture,i.TEXTURE0+R)}function j(V,R){let _t=n.get(V);if(V.version>0&&_t.__version!==V.version){Z(_t,V,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture,i.TEXTURE0+R)}let pt={[bn]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},ct={[rn]:i.NEAREST,[Vl]:i.NEAREST_MIPMAP_NEAREST,[Qh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[fd]:i.LINEAR_MIPMAP_NEAREST,[Xs]:i.LINEAR_MIPMAP_LINEAR},mt={[gd]:i.NEVER,[lu]:i.ALWAYS,[_d]:i.LESS,[ou]:i.LEQUAL,[xd]:i.EQUAL,[au]:i.GEQUAL,[yd]:i.GREATER,[vd]:i.NOTEQUAL};function et(V,R){let _t=R.magFilter,Pt=R.minFilter;if(R.type===zn&&R.format!==Ni&&R.format!==zi&&t.has("OES_texture_float_linear")===!1&&((_t!==rn||Pt!==rn&&Pt!==Vl)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),_t=rn,Pt=Pt!==rn&&Pt!==pn&&R.mipmaps.length>0?Vl:rn),i.texParameteri(V,i.TEXTURE_WRAP_S,pt[R.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,pt[R.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,pt[R.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,ct[_t]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,ct[Pt]),R.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,mt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===rn||R.minFilter!==Qh&&R.minFilter!==Xs||R.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,Ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function rt(V,R){let _t=!1;V.__webglInit===void 0&&(V.__webglInit=!0,R.addEventListener("dispose",T),A(R));let Pt=R.source,Ct=p.get(Pt);Ct===void 0&&(Ct={},p.set(Pt,Ct));let Lt=B(R);if(Lt!==V.__cacheKey){Ct[Lt]===void 0&&(Ct[Lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,_t=!0),Ct[Lt].usedTimes++;let Ht=Ct[V.__cacheKey];Ht!==void 0&&(Ct[V.__cacheKey].usedTimes--,Ht.usedTimes===0&&Q(R)),V.__cacheKey=Lt,V.__webglTexture=Ct[Lt].texture}return _t}function C(V,R,_t){return Math.floor(Math.floor(V/_t)/R)}function I(V,R,_t,Pt){let Lt=V.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,_t,Pt,R.data);else{Lt.sort((Jt,nt)=>Jt.start-nt.start);let Ht=0;for(let Jt=1;Jt<Lt.length;Jt++){let nt=Lt[Ht],wt=Lt[Jt],Dt=nt.start+nt.count,kt=C(wt.start,R.width,4),Yt=C(nt.start,R.width,4);wt.start<=Dt+1&&kt===Yt&&C(wt.start+wt.count-1,R.width,4)===kt?nt.count=Math.max(nt.count,wt.start+wt.count-nt.start):(++Ht,Lt[Ht]=wt)}Lt.length=Ht+1;let At=e.getParameter(i.UNPACK_ROW_LENGTH),Et=e.getParameter(i.UNPACK_SKIP_PIXELS),Gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Jt=0,nt=Lt.length;Jt<nt;Jt++){let wt=Lt[Jt],Dt=Math.floor(wt.start/4),kt=Math.ceil(wt.count/4),Yt=Dt%R.width,Zt=Math.floor(Dt/R.width),ae=kt,Ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Yt,Zt,ae,Ut,_t,Pt,R.data)}V.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,At),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function L(V,R,_t){let Pt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Pt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Pt=i.TEXTURE_3D);let Ct=rt(V,R),Lt=R.source;e.bindTexture(Pt,V.__webglTexture,i.TEXTURE0+_t);let Ht=n.get(Lt);if(Lt.version!==Ht.__version||Ct===!0){if(e.activeTexture(i.TEXTURE0+_t),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ut=Ie.getPrimaries(Ie.workingColorSpace),te=R.colorSpace===ns?null:Ie.getPrimaries(R.colorSpace),re=R.colorSpace===ns||Ut===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Et=x(R.image,!1,s.maxTextureSize);Et=ne(R,Et);let Gt=r.convert(R.format,R.colorSpace),Jt=r.convert(R.type),nt=S(R.internalFormat,Gt,Jt,R.normalized,R.colorSpace,R.isVideoTexture);et(Pt,R);let wt,Dt=R.mipmaps,kt=R.isVideoTexture!==!0,Yt=Ht.__version===void 0||Ct===!0,Zt=Lt.dataReady,ae=M(R,Et);if(R.isDepthTexture)nt=_(R.format===zi,R.type),Yt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,nt,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,nt,Et.width,Et.height,0,Gt,Jt,null));else if(R.isDataTexture)if(Dt.length>0){kt&&Yt&&e.texStorage2D(i.TEXTURE_2D,ae,nt,Dt[0].width,Dt[0].height);for(let Ut=0,te=Dt.length;Ut<te;Ut++)wt=Dt[Ut],kt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,wt.width,wt.height,Gt,Jt,wt.data):e.texImage2D(i.TEXTURE_2D,Ut,nt,wt.width,wt.height,0,Gt,Jt,wt.data);R.generateMipmaps=!1}else kt?(Yt&&e.texStorage2D(i.TEXTURE_2D,ae,nt,Et.width,Et.height),Zt&&I(R,Et,Gt,Jt)):e.texImage2D(i.TEXTURE_2D,0,nt,Et.width,Et.height,0,Gt,Jt,Et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){kt&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,nt,Dt[0].width,Dt[0].height,Et.depth);for(let Ut=0,te=Dt.length;Ut<te;Ut++)if(wt=Dt[Ut],R.format!==Ei)if(Gt!==null)if(kt){if(Zt)if(R.layerUpdates.size>0){let re=xu(wt.width,wt.height,R.format,R.type);for(let Xt of R.layerUpdates){let be=wt.data.subarray(Xt*re/wt.data.BYTES_PER_ELEMENT,(Xt+1)*re/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,Xt,wt.width,wt.height,1,Gt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,wt.width,wt.height,Et.depth,Gt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ut,nt,wt.width,wt.height,Et.depth,0,wt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,wt.width,wt.height,Et.depth,Gt,Jt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ut,nt,wt.width,wt.height,Et.depth,0,Gt,Jt,wt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{kt&&Yt&&e.texStorage2D(i.TEXTURE_2D,ae,nt,Dt[0].width,Dt[0].height);for(let Ut=0,te=Dt.length;Ut<te;Ut++)wt=Dt[Ut],R.format!==Ei?Gt!==null?kt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ut,0,0,wt.width,wt.height,Gt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ut,nt,wt.width,wt.height,0,wt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,wt.width,wt.height,Gt,Jt,wt.data):e.texImage2D(i.TEXTURE_2D,Ut,nt,wt.width,wt.height,0,Gt,Jt,wt.data)}else if(R.isDataArrayTexture)if(kt){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,nt,Et.width,Et.height,Et.depth),Zt)if(R.layerUpdates.size>0){let Ut=xu(Et.width,Et.height,R.format,R.type);for(let te of R.layerUpdates){let re=Et.data.subarray(te*Ut/Et.data.BYTES_PER_ELEMENT,(te+1)*Ut/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,Et.width,Et.height,1,Gt,Jt,re)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Gt,Jt,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,Et.width,Et.height,Et.depth,0,Gt,Jt,Et.data);else if(R.isData3DTexture)kt?(Yt&&e.texStorage3D(i.TEXTURE_3D,ae,nt,Et.width,Et.height,Et.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Gt,Jt,Et.data)):e.texImage3D(i.TEXTURE_3D,0,nt,Et.width,Et.height,Et.depth,0,Gt,Jt,Et.data);else if(R.isFramebufferTexture){if(Yt)if(kt)e.texStorage2D(i.TEXTURE_2D,ae,nt,Et.width,Et.height);else{let Ut=Et.width,te=Et.height;for(let re=0;re<ae;re++)e.texImage2D(i.TEXTURE_2D,re,nt,Ut,te,0,Gt,Jt,null),Ut>>=1,te>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ut=i.canvas;if(Ut.getAttribute("content")!=="drawable"&&Ut.setAttribute("content","drawable"),Et.hasAttribute("drawable")||Et.setAttribute("drawable",""),Et.parentNode!==Ut){Ut.appendChild(Et),h.add(R),Ut.onpaint=be=>{let en=be.changedElements;for(let Gn of h)en.includes(Gn.image)&&(Gn.needsUpdate=!0)},Ut.requestPaint();return}let te;try{te=Ut.getElementImageDefaultSize(Et)}catch(be){if(be.name!=="InvalidStateError")throw be;Ut.requestPaint();return}let re=Math.ceil(te.width),Xt=Math.ceil(te.height);if(re===0||Xt===0)return;(Yt||V.__width!==re||V.__height!==Xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,re,Xt,0,i.RGBA,i.UNSIGNED_BYTE,null),V.__width=re,V.__height=Xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Et,{width:re,height:Xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(kt&&Yt){let Ut=ue(Dt[0]);e.texStorage2D(i.TEXTURE_2D,ae,nt,Ut.width,Ut.height)}for(let Ut=0,te=Dt.length;Ut<te;Ut++)wt=Dt[Ut],kt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Gt,Jt,wt):e.texImage2D(i.TEXTURE_2D,Ut,nt,Gt,Jt,wt);R.generateMipmaps=!1}else if(kt){if(Yt){let Ut=ue(Et);e.texStorage2D(i.TEXTURE_2D,ae,nt,Ut.width,Ut.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,Jt,Et)}else e.texImage2D(i.TEXTURE_2D,0,nt,Gt,Jt,Et);E(R)&&R.mipmapsAutoUpdate===!0&&y(Pt),Ht.__version=Lt.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function Z(V,R,_t){if(R.image.length!==6)return;let Pt=rt(V,R),Ct=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_t);let Lt=n.get(Ct);if(Ct.version!==Lt.__version||Pt===!0){e.activeTexture(i.TEXTURE0+_t);let Ht=Ie.getPrimaries(Ie.workingColorSpace),At=R.colorSpace===ns?null:Ie.getPrimaries(R.colorSpace),Et=R.colorSpace===ns||Ht===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Gt=R.isCompressedTexture||R.image[0].isCompressedTexture,Jt=R.image[0]&&R.image[0].isDataTexture,nt=[];for(let Xt=0;Xt<6;Xt++)!Gt&&!Jt?nt[Xt]=x(R.image[Xt],!0,s.maxCubemapSize):nt[Xt]=Jt?R.image[Xt].image:R.image[Xt],nt[Xt]=ne(R,nt[Xt]);let wt=nt[0],Dt=r.convert(R.format,R.colorSpace),kt=r.convert(R.type),Yt=S(R.internalFormat,Dt,kt,R.normalized,R.colorSpace),Zt=R.isVideoTexture!==!0,ae=Lt.__version===void 0||Pt===!0,Ut=Ct.dataReady,te=M(R,wt);et(i.TEXTURE_CUBE_MAP,R);let re;if(R.isDepthTexture){if(Yt=_(R.format===zi,R.type),ae)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Yt,wt.width,wt.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Yt,wt.width,wt.height,0,Dt,kt,null)}else if(Gt){Zt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Yt,wt.width,wt.height);for(let Xt=0;Xt<6;Xt++){re=nt[Xt].mipmaps;for(let be=0;be<re.length;be++){let en=re[be];R.format!==Ei?Dt!==null?Zt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be,0,0,en.width,en.height,Dt,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be,Yt,en.width,en.height,0,en.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be,0,0,en.width,en.height,Dt,kt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be,Yt,en.width,en.height,0,Dt,kt,en.data)}}}else{if(re=R.mipmaps,Zt&&ae){re.length>0&&te++;let Xt=ue(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Yt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(Jt){Zt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,nt[Xt].width,nt[Xt].height,Dt,kt,nt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Yt,nt[Xt].width,nt[Xt].height,0,Dt,kt,nt[Xt].data);for(let be=0;be<re.length;be++){let Gn=re[be].image[Xt].image;Zt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be+1,0,0,Gn.width,Gn.height,Dt,kt,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be+1,Yt,Gn.width,Gn.height,0,Dt,kt,Gn.data)}}else{Zt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Dt,kt,nt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Yt,Dt,kt,nt[Xt]);for(let be=0;be<re.length;be++){let en=re[be];Zt?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be+1,0,0,Dt,kt,en.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,be+1,Yt,Dt,kt,en.image[Xt])}}}E(R)&&R.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Lt.__version=Ct.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function $(V,R,_t,Pt,Ct,Lt){let Ht=r.convert(_t.format,_t.colorSpace),At=r.convert(_t.type),Et=S(_t.internalFormat,Ht,At,_t.normalized,_t.colorSpace),Gt=n.get(R),Jt=n.get(_t);if(Jt.__renderTarget=R,!Gt.__hasExternalTextures){let nt=Math.max(1,R.width>>Lt),wt=Math.max(1,R.height>>Lt);Ct===i.TEXTURE_3D||Ct===i.TEXTURE_2D_ARRAY?e.texImage3D(Ct,Lt,Et,nt,wt,R.depth,0,Ht,At,null):e.texImage2D(Ct,Lt,Et,nt,wt,0,Ht,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),Ot(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,Ct,Jt.__webglTexture,0,se(R)):(Ct===i.TEXTURE_2D||Ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pt,Ct,Jt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(V,R,_t){if(i.bindRenderbuffer(i.RENDERBUFFER,V),R.depthBuffer){let Pt=R.depthTexture,Ct=Pt&&Pt.isDepthTexture?Pt.type:null,Lt=_(R.stencilBuffer,Ct),Ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(R),Lt,R.width,R.height):_t?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(R),Lt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,V)}else{let Pt=R.textures;for(let Ct=0;Ct<Pt.length;Ct++){let Lt=Pt[Ct],Ht=r.convert(Lt.format,Lt.colorSpace),At=r.convert(Lt.type),Et=S(Lt.internalFormat,Ht,At,Lt.normalized,Lt.colorSpace);Ot(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(R),Et,R.width,R.height):_t?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(R),Et,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Et,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(V,R,_t){let Pt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ct=n.get(R.depthTexture);Ct.__renderTarget=R;let Lt=Pt?R.depthTexture.image[0]:R.depthTexture.image;(!Ct.__webglTexture||Lt.width!==R.width||Lt.height!==R.height)&&(Lt.width=R.width,Lt.height=R.height,R.depthTexture.needsUpdate=!0),Pt?j(R.depthTexture,0):N(R.depthTexture,0);let Ht=Ct.__webglTexture,At=se(R),Et=Pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+_t:i.TEXTURE_2D,Gt=R.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ni)Ot(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Et,Ht,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Et,Ht,0);else if(R.depthTexture.format===zi)Ot(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Et,Ht,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Et,Ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(V){let R=n.get(V),_t=V.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==V.depthTexture){let Pt=V.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Pt){let Ct=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Pt.removeEventListener("dispose",Ct)};Pt.addEventListener("dispose",Ct),R.__depthDisposeCallback=Ct}R.__boundDepthTexture=Pt}if(V.depthTexture&&!R.__autoAllocateDepthBuffer)if(_t)for(let Pt=0;Pt<6;Pt++)ot(R.__webglFramebuffer[Pt],V,Pt);else V.texture.mipmaps.length>0?ot(R.__webglFramebuffer[0],V,0):ot(R.__webglFramebuffer,V,0);else if(_t){R.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Pt]),R.__webglDepthbuffer[Pt]===void 0)R.__webglDepthbuffer[Pt]=i.createRenderbuffer(),tt(R.__webglDepthbuffer[Pt],V,!1);else{let Ct=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=R.__webglDepthbuffer[Pt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Lt)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),tt(R.__webglDepthbuffer,V,!1);else{let Ct=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(V,R,_t){let Pt=n.get(V);R!==void 0&&$(Pt.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_t!==void 0&&Mt(V)}function bt(V){let R=V.texture,_t=n.get(V),Pt=n.get(R);V.addEventListener("dispose",U),A(V);let Ct=V.textures,Lt=V.isWebGLCubeRenderTarget===!0,Ht=Ct.length>1;if(Ht||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture()),Pt.__version=R.version,o.memory.textures++),Lt){_t.__webglFramebuffer=[];for(let At=0;At<6;At++)if(R.mipmaps.length>0){_t.__webglFramebuffer[At]=[];for(let Et=0;Et<R.mipmaps.length;Et++)_t.__webglFramebuffer[At][Et]=i.createFramebuffer()}else _t.__webglFramebuffer[At]=i.createFramebuffer()}else{if(R.mipmaps.length>0){_t.__webglFramebuffer=[];for(let At=0;At<R.mipmaps.length;At++)_t.__webglFramebuffer[At]=i.createFramebuffer()}else _t.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let At=0,Et=Ct.length;At<Et;At++){let Gt=n.get(Ct[At]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Ot(V)===!1){_t.__webglMultisampledFramebuffer=i.createFramebuffer(),_t.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer);for(let At=0;At<Ct.length;At++){let Et=Ct[At];_t.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let Gt=r.convert(Et.format,Et.colorSpace),Jt=r.convert(Et.type),nt=S(Et.internalFormat,Gt,Jt,Et.normalized,Et.colorSpace,V.isXRRenderTarget===!0),wt=se(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,nt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,_t.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(_t.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(_t.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Pt.__webglTexture),et(i.TEXTURE_CUBE_MAP,R);for(let At=0;At<6;At++)if(R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)$(_t.__webglFramebuffer[At][Et],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Et);else $(_t.__webglFramebuffer[At],V,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);E(R)?y(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Ht){for(let At=0,Et=Ct.length;At<Et;At++){let Gt=Ct[At],Jt=n.get(Gt),nt=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(nt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Jt.__webglTexture),et(nt,Gt),$(_t.__webglFramebuffer,V,Gt,i.COLOR_ATTACHMENT0+At,nt,0),E(Gt)&&y(nt)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(At=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,Pt.__webglTexture),et(At,R),R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)$(_t.__webglFramebuffer[Et],V,R,i.COLOR_ATTACHMENT0,At,Et);else $(_t.__webglFramebuffer,V,R,i.COLOR_ATTACHMENT0,At,0);E(R)?y(At):R.mipmaps.length>0&&i.texParameteri(At,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&Mt(V)}function Y(V){let R=V.textures;for(let _t=0,Pt=R.length;_t<Pt;_t++){let Ct=R[_t];if(E(Ct)&&Ct.mipmapsAutoUpdate===!0){let Lt=w(V),Ht=n.get(Ct).__webglTexture;e.bindTexture(Lt,Ht),y(Lt),e.unbindTexture()}}}let Bt=[];function Nt(V){if(V.samples>0){if(Ot(V)===!1){let R=V.textures,_t=V.width,Pt=V.height,Ct=i.COLOR_BUFFER_BIT,Lt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(V),At=R.length>1;if(At)for(let Gt=0;Gt<R.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Gt=0;Gt<R.length;Gt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Ct|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Ct|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Gt]);let Jt=n.get(R[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,_t,Pt,0,0,_t,Pt,Ct,i.NEAREST),l===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+Gt),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&Bt.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Gt=0;Gt<R.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Gt]);let Jt=n.get(R[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let R=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function se(V){return Math.min(s.maxSamples,V.samples)}function Ot(V){let R=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ee(V){let R=o.render.frame;u.get(V)!==R&&(u.set(V,R),V.update())}function ne(V,R){let _t=V.colorSpace,Pt=V.format,Ct=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||_t!==wo&&_t!==ns&&(Ie.getTransfer(_t)===We?(Pt!==Ei||Ct!==Wn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",_t)),R}function ue(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=z,this.setTextureUnits=H,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=dt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ot,this.dispose=G}function Dv(i,t){function e(n,s=ns){let r,o=Ie.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===Ei)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oa||n===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===wc||n===aa||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new li({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new Ru,g={},x=e.getContextAttributes(),E=null,y=null,w=[],S=[],_=new Tt,M=null,A=null,b=new Pn;b.viewport=new Ye;let T=new Pn;T.viewport=new Ye;let U=[b,T],D=new Gl,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let N=w[B];return N===void 0&&(N=new Ir,w[B]=N),N.getTargetRaySpace()},this.getControllerGrip=function(B){let N=w[B];return N===void 0&&(N=new Ir,w[B]=N),N.getGripSpace()},this.getHand=function(B){let N=w[B];return N===void 0&&(N=new Ir,w[B]=N),N.getHandSpace()};function st(B){let N=S.indexOf(B.inputSource);if(N===-1)return;let O=w[N];O!==void 0&&(O.update(B.inputSource,B.frame,c||o),O.dispatchEvent({type:B.type,data:B.inputSource}))}function Q(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",X);for(let B=0;B<w.length;B++){let N=S[B];N!==null&&(S[B]=null,w[B].disconnect(N))}k=null,G=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(E),p=null,f=null,h=null,s=null,y=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),A!==null){let B=A.camera;B.fov=A.fov,B.zoom=A.zoom,B.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,at=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=x.stencil?zi:Ni,at=x.stencil?qs:Si);let pt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ti(f.textureWidth,f.textureHeight,{format:Ei,type:Wn,depthTexture:new ji(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let O={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ti(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(B){for(let N=0;N<B.removed.length;N++){let O=B.removed[N],at=S.indexOf(O);at>=0&&(S[at]=null,w[at].disconnect(O))}for(let N=0;N<B.added.length;N++){let O=B.added[N],at=S.indexOf(O);if(at===-1){for(let pt=0;pt<w.length;pt++)if(pt>=S.length){S.push(O),at=pt;break}else if(S[pt]===null){S[pt]=O,at=pt;break}if(at===-1)break}let j=w[at];j&&j.connect(O)}}function W(B,N){N===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(N.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let N=B.near,O=B.far;m.texture!==null&&(m.depthNear>0&&(N=m.depthNear),m.depthFar>0&&(O=m.depthFar)),D.near=T.near=b.near=N,D.far=T.far=b.far=O,(k!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,G=D.far),D.layers.mask=B.layers.mask|6,b.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let at=B.parent,j=D.cameras;W(D,at);for(let pt=0;pt<j.length;pt++)W(j[pt],at);D.projectionMatrix.copy(b.projectionMatrix),D.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&B.isPerspectiveCamera&&(A={camera:B,fov:B.fov,zoom:B.zoom}),q(B,D,at)};function q(B,N,O){O===null?B.matrix.copy(N.matrixWorld):(B.matrix.copy(O.matrixWorld),B.matrix.invert(),B.matrix.multiply(N.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Rr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(B){return g[B]};let z=null;function H(B,N){if(u=N.getViewerPose(c||o),d=N,u!==null){let O=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let at=!1;O.length!==D.cameras.length&&(D.cameras.length=0,at=!0);for(let mt=0;mt<O.length;mt++){let et=O[mt],rt=null;if(p!==null)rt=p.getViewport(et);else{let I=h.getViewSubImage(f,et);rt=I.viewport,mt===0&&(t.setRenderTargetTextures(y,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(y))}let C=U[mt];C===void 0&&(C=new Pn,C.layers.enable(mt),C.viewport=new Ye,U[mt]=C),C.matrix.fromArray(et.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(et.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(rt.x,rt.y,rt.width,rt.height),mt===0&&(D.matrix.copy(C.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),at===!0&&D.cameras.push(C)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let mt=h.getDepthInformation(O[0]);mt&&mt.isValid&&mt.texture&&m.init(mt,s.renderState)}if(j&&j.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let mt=0;mt<O.length;mt++){let et=O[mt].camera;if(et){let rt=g[et];rt||(rt=new Uo,g[et]=rt);let C=h.getCameraImage(et);rt.sourceTexture=C}}}}for(let O=0;O<w.length;O++){let at=S[O],j=w[O];at!==null&&j!==void 0&&j.update(at,N,c||o)}z&&z(B,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),d=null}let K=new ep;K.setAnimationLoop(H),this.setAnimationLoop=function(B){z=B},this.dispose=function(){}}},Ov=new Fe,up=new Me;up.set(-1,0,0,0,1,0,0,0,1);function Fv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,mu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),E=x.envMap,y=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(up),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bv(i,t,e,n){let s={},r={};function o(x,E){let y=E.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,E){let y=s[x.id];y===void 0&&(d(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(x,w);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let E=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,_=y.length;S<_;S++){let M=y[S];if(Array.isArray(M))for(let A=0,b=M.length;A<b;A++)u(M[A],S,A,w);else u(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,y,w){if(f(x,E,y,w)===!0){let S=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let A=0;A<_.length;A++){let b=_[A],T=v(b,!0);h(b,x.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function h(x,E,y){typeof x=="number"||typeof x=="boolean"?E[y]=x:x.isMatrix3?(E[y]=x.elements[0],E[y+1]=x.elements[1],E[y+2]=x.elements[2],E[y+3]=0,E[y+4]=x.elements[3],E[y+5]=x.elements[4],E[y+6]=x.elements[5],E[y+7]=0,E[y+8]=x.elements[6],E[y+9]=x.elements[7],E[y+10]=x.elements[8],E[y+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-y),y):x.toArray(E,y)}function f(x,E,y,w){let S=x.value,_=E+"_"+y;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let M=w[_],A=!1;for(let b=0;b<S.length;b++)p(S[b],M,b)===!0&&(A=!0);return A}return p(S,w,_)}function p(x,E,y){if(E[y]===void 0)return typeof x=="number"||typeof x=="boolean"?E[y]=x:ArrayBuffer.isView(x)?E[y]=x.slice():E[y]=x.clone(),!0;{let w=E[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function d(x){let E=x.uniforms,y=0,w=16;for(let _=0,M=E.length;_<M;_++){let A=Array.isArray(E[_])?E[_]:[E[_]];for(let b=0,T=A.length;b<T;b++){let U=A[b],D=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(E[_])||Array.isArray(U.value),G=y;for(let Q=0,X=D.length;Q<X;Q++){let W=D[Q],q=v(W,k),z=y%w,H=z%q.boundary,K=z+H;y+=H,K!==0&&w-K<q.storage&&(y+=w-K),Q===0&&(G=y),y+=q.storage}let st=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new st((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let S=y%w;return S>0&&(y+=w-S),x.__size=y,x.__cache={},this}function v(x,E){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function kv(){return ki===null&&(ki=new Oi(zv,16,16,vs,bi),ki.name="DFG_LUT",ki.minFilter=pn,ki.magFilter=pn,ki.wrapS=Ii,ki.wrapT=Ii,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Nc=class{constructor(t={}){let{canvas:e=Md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Wn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,m=new Set([Jl,$l,Zl]),g=new Set([Wn,Si,Zr,qs,Xl,ql]),x=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1,U=null,D=null,k=null,G=null;this._outputColorSpace=ge;let st=0,Q=0,X=null,W=-1,q=null,z=new Ye,H=new Ye,K=null,B=new oe(0),N=0,O=e.width,at=e.height,j=1,pt=null,ct=null,mt=new Ye(0,0,O,at),et=new Ye(0,0,O,at),rt=!1,C=new us,I=new vl,L=!1,Z=!1,$=new Fe,tt=new J,ot=new Ye,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function bt(){return X===null?j:1}let Y=n;function Bt(P,lt){return e.getContext(P,lt)}let Nt,se,Ot,Ee,ne,ue,V,R,_t,Pt,Ct,Lt,Ht,At,Et,Gt,Jt,nt,wt,Dt,kt,Yt,Zt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),Y===null){let lt="webgl2";if(Y=Bt(lt,P),Y===null)throw Bt(lt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(P){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),de("WebGLRenderer: "+P.message),P}function ae(){Nt=new Kx(Y),Nt.init(),kt=new Dv(Y,Nt),se=new kx(Y,Nt,t,kt),Ot=new Iv(Y,Nt),se.reversedDepthBuffer&&f&&Ot.buffers.depth.setReversed(!0),D=Y.createFramebuffer(),k=Y.createFramebuffer(),G=Y.createFramebuffer(),Ee=new ty(Y),ne=new _v,ue=new Lv(Y,Nt,Ot,ne,se,kt,Ee),V=new Jx(b),R=new Q0(Y),Yt=new Bx(Y,R),_t=new jx(Y,R,Ee,Yt),Pt=new ny(Y,_t,R,Yt,Ee),nt=new ey(Y,se,ue),Et=new Hx(ne),Ct=new gv(b,V,Nt,se,Yt,Et),Lt=new Fv(b,ne),Ht=new yv,At=new wv(Nt),Jt=new Fx(b,V,Ot,Pt,d,l),Gt=new Pv(b,Pt,se),Zt=new Bv(Y,Ee,se,Ot),wt=new zx(Y,Nt,Ee),Dt=new Qx(Y,Nt,Ee),Ee.programs=Ct.programs,b.capabilities=se,b.extensions=Nt,b.properties=ne,b.renderLists=Ht,b.shadowMap=Gt,b.state=Ot,b.info=Ee}v!==Wn&&(A=new sy(v,e.width,e.height,a,s,r));let Ut=new Cu(b,Y);this.xr=Ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let P=Nt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Nt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P===void 0||P===j||(j=P,this.setSize(O,at,!1))},this.getSize=function(P){return P.set(O,at)},this.setSize=function(P,lt,St=!0){if(Ut.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,at=lt,e.width=Math.floor(P*j),e.height=Math.floor(lt*j),St===!0&&(e.style.width=P+"px",e.style.height=lt+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,lt)},this.getDrawingBufferSize=function(P){return P.set(O*j,at*j).floor()},this.setDrawingBufferSize=function(P,lt,St){O=P,at=lt,j=St,e.width=Math.floor(P*St),e.height=Math.floor(lt*St),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,lt)},this.setEffects=function(P){if(v===Wn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let lt=0;lt<P.length;lt++)if(P[lt].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(mt)},this.setViewport=function(P,lt,St,yt){P.isVector4?mt.set(P.x,P.y,P.z,P.w):mt.set(P,lt,St,yt),Ot.viewport(z.copy(mt).multiplyScalar(bt()).round())},this.getScissor=function(P){return P.copy(et)},this.setScissor=function(P,lt,St,yt){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,lt,St,yt),Ot.scissor(H.copy(et).multiplyScalar(bt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(P){Ot.setScissorTest(rt=P)},this.setOpaqueSort=function(P){pt=P},this.setTransparentSort=function(P){ct=P},this.getClearColor=function(P){return P.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(P=!0,lt=!0,St=!0){let yt=0;if(P){let vt=!1;if(X!==null){let qt=X.texture.format;vt=m.has(qt)}if(vt){let qt=X.texture.type,ie=g.has(qt),Wt=Jt.getClearColor(),Kt=Jt.getClearAlpha(),he=Wt.r,me=Wt.g,Ce=Wt.b;ie?(x[0]=he,x[1]=me,x[2]=Ce,x[3]=Kt,Y.clearBufferuiv(Y.COLOR,0,x)):(E[0]=he,E[1]=me,E[2]=Ce,E[3]=Kt,Y.clearBufferiv(Y.COLOR,0,E))}else yt|=Y.COLOR_BUFFER_BIT}lt&&(yt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(yt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),yt!==0&&Y.clear(yt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),U=P},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),A!==null&&A.dispose(),Jt.dispose(),Ht.dispose(),At.dispose(),ue.dispose(),ne.dispose(),V.dispose(),Pt.dispose(),_t.dispose(),Yt.dispose(),Zt.dispose(),Ct.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",eo),Ut.removeEventListener("sessionend",no),Ri.stop()};function te(P){P.preventDefault(),Ao("WebGLRenderer: Context Lost."),T=!0}function re(){Ao("WebGLRenderer: Context Restored."),T=!1;let P=Ee.autoReset,lt=Gt.enabled,St=Gt.autoUpdate,yt=Gt.needsUpdate,vt=Gt.type;ae(),Ee.autoReset=P,Gt.enabled=lt,Gt.autoUpdate=St,Gt.needsUpdate=yt,Gt.type=vt}function Xt(P){de("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function be(P){let lt=P.target;lt.removeEventListener("dispose",be),en(lt)}function en(P){Gn(P),ne.remove(P)}function Gn(P){let lt=ne.get(P).programs;lt!==void 0&&(lt.forEach(function(St){Ct.releaseProgram(St)}),(P.isShaderMaterial||P.isNodeMaterial)&&Ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,lt,St,yt,vt,qt){lt===null&&(lt=Mt);let ie=vt.isMesh&&vt.matrixWorld.determinantAffine()<0,Wt=ya(P,lt,St,yt,vt);Ot.setMaterial(yt,ie);let Kt=St.index,he=1;if(yt.wireframe===!0){if(Kt=_t.getWireframeAttribute(St),Kt===void 0)return;he=2}let me=St.drawRange,Ce=St.attributes.position,le=me.start*he,we=(me.start+me.count)*he;qt!==null&&(le=Math.max(le,qt.start*he),we=Math.min(we,(qt.start+qt.count)*he)),Kt!==null?(le=Math.max(le,0),we=Math.min(we,Kt.count)):Ce!=null&&(le=Math.max(le,0),we=Math.min(we,Ce.count));let Je=we-le;if(Je<0||Je===1/0)return;Yt.setup(vt,yt,Wt,St,Kt);let F,ht=wt;if(Kt!==null&&(F=R.get(Kt),ht=Dt,ht.setIndex(F)),vt.isMesh)yt.wireframe===!0?(Ot.setLineWidth(yt.wireframeLinewidth*bt()),ht.setMode(Y.LINES)):ht.setMode(Y.TRIANGLES);else if(vt.isLine){let xt=yt.linewidth;xt===void 0&&(xt=1),Ot.setLineWidth(xt*bt()),vt.isLineSegments?ht.setMode(Y.LINES):vt.isLineLoop?ht.setMode(Y.LINE_LOOP):ht.setMode(Y.LINE_STRIP)}else vt.isPoints?ht.setMode(Y.POINTS):vt.isSprite&&ht.setMode(Y.TRIANGLES);if(vt.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))ht.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{let xt=vt._multiDrawStarts,it=vt._multiDrawCounts,ft=vt._multiDrawCount,ut=Kt?R.get(Kt).bytesPerElement:1,Rt=ne.get(yt).currentProgram.getUniforms();for(let gt=0;gt<ft;gt++)Rt.setValue(Y,"_gl_DrawID",gt),ht.render(xt[gt]/ut,it[gt])}else if(vt.isInstancedMesh)ht.renderInstances(le,Je,vt.count);else if(St.isInstancedBufferGeometry){let xt=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,it=Math.min(St.instanceCount,xt);ht.renderInstances(le,Je,it)}else ht.render(le,Je)};function Qr(P,lt,St,yt){U!==null&&P.isNodeMaterial&&U.setObject(yt,P),L===!0&&Et.setState(P,St,!1),P.transparent===!0&&P.side===Re&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,di(P,lt,yt),P.side=xs,P.needsUpdate=!0,di(P,lt,yt),P.side=Re):di(P,lt,yt)}this.compile=function(P,lt,St=null){St===null&&(St=P),U!==null&&U.renderStart(P,lt,St),S=At.get(St),S.init(lt),M.push(S),St.traverseVisible(function(vt){vt.isLight&&vt.layers.test(lt.layers)&&(S.pushLight(vt),vt.castShadow&&S.pushShadow(vt))}),P!==St&&P.traverseVisible(function(vt){vt.isLight&&vt.layers.test(lt.layers)&&(S.pushLight(vt),vt.castShadow&&S.pushShadow(vt))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Z=this.localClippingEnabled,L=Et.init(this.clippingPlanes,Z),L===!0&&Et.setGlobalState(this.clippingPlanes,lt),U!==null&&Gt.render(S.state.shadowsArray,St,lt);let yt=new Set;return P.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;let qt=vt.material;if(qt)if(Array.isArray(qt))for(let ie=0;ie<qt.length;ie++){let Wt=qt[ie];Qr(Wt,St,lt,vt),yt.add(Wt)}else Qr(qt,St,lt,vt),yt.add(qt)}),S=M.pop(),U!==null&&U.renderEnd(),yt},this.compileAsync=function(P,lt,St=null){let yt=this.compile(P,lt,St);return new Promise(vt=>{function qt(){if(yt.forEach(function(ie){let Kt=ne.get(ie).currentProgram;(Kt===void 0||Kt.isReady())&&yt.delete(ie)}),yt.size===0){vt(P);return}setTimeout(qt,10)}Nt.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let Qs=null;function to(P){Qs&&Qs(P)}function eo(){Ri.stop()}function no(){Ri.start()}let Ri=new ep;Ri.setAnimationLoop(to),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(P){Qs=P,Ut.setAnimationLoop(P),P===null?Ri.stop():Ri.start()},Ut.addEventListener("sessionstart",eo),Ut.addEventListener("sessionend",no),this.render=function(P,lt){if(lt!==void 0&&lt.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;U!==null&&U.renderStart(P,lt);let St=Ut.enabled===!0&&Ut.isPresenting===!0,yt=A!==null&&(X===null||St)&&A.begin(b,X);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),lt.parent===null&&lt.matrixWorldAutoUpdate===!0&&lt.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(lt),lt=Ut.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,lt,X),S=At.get(P,M.length),S.init(lt),S.state.textureUnits=ue.getTextureUnits(),M.push(S),$.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),lt.isArrayCamera?I.setFromArrayCamera(lt):C.setFromProjectionMatrix($,ri,lt.reversedDepth),Z=this.localClippingEnabled,L=Et.init(this.clippingPlanes,Z),w=Ht.get(P,_.length),w.init(),_.push(w),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let ie=b.xr.getDepthSensingMesh();ie!==null&&tr(ie,lt,-1/0,b.sortObjects)}tr(P,lt,0,b.sortObjects),w.finish(),U!==null&&U.updateLights(S.state.lightsArray),b.sortObjects===!0&&w.sort(pt,ct),dt=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,dt&&Jt.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),L===!0&&Et.beginShadows();let vt=S.state.shadowsArray;if(Gt.render(vt,P,lt),L===!0&&Et.endShadows(),(yt&&A.hasRenderPass())===!1){let ie=w.opaque,Wt=w.transmissive;if(S.setupLights(),lt.isArrayCamera){let Kt=lt.cameras;if(Wt.length>0)for(let he=0,me=Kt.length;he<me;he++){let Ce=Kt[he];io(ie,Wt,P,Ce)}dt&&Jt.render(P);for(let he=0,me=Kt.length;he<me;he++){let Ce=Kt[he];on(w,P,Ce,Ce.viewport)}}else Wt.length>0&&io(ie,Wt,P,lt),dt&&Jt.render(P),on(w,P,lt)}X!==null&&Q===0&&(ue.updateMultisampleRenderTarget(X),ue.updateRenderTargetMipmap(X)),yt&&A.end(b),P.isScene===!0&&P.onAfterRender(b,P,lt),Yt.resetDefaultState(),W=-1,q=null,M.pop(),M.length>0?(S=M[M.length-1],ue.setTextureUnits(S.state.textureUnits),L===!0&&Et.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function tr(P,lt,St,yt){if(P.visible===!1)return;if(P.layers.test(lt.layers)){if(P.isGroup)St=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(lt);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let ie=lt.isArrayCamera?I:C;if(!P.frustumCulled||P.intersectsFrustum(ie)){yt&&ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4($);let Wt=Pt.update(P),Kt=P.material;Kt.visible&&w.push(P,Wt,Kt,St,ot.z,null,lt)}}else if(P.isMesh||P.isLine||P.isPoints){let ie=lt.isArrayCamera?I:C;if(!P.frustumCulled||P.intersectsFrustum(ie)){let Wt=Pt.update(P),Kt=P.material;if(yt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ot.copy(P.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),ot.copy(Wt.boundingSphere.center)),ot.applyMatrix4(P.matrixWorld).applyMatrix4($)),Array.isArray(Kt)){let he=Wt.groups;for(let me=0,Ce=he.length;me<Ce;me++){let le=he[me],we=Kt[le.materialIndex];we&&we.visible&&w.push(P,Wt,we,St,ot.z,le,lt)}}else Kt.visible&&w.push(P,Wt,Kt,St,ot.z,null,lt)}}}let qt=P.children;for(let ie=0,Wt=qt.length;ie<Wt;ie++)tr(qt[ie],lt,St,yt)}function on(P,lt,St,yt){let{opaque:vt,transmissive:qt,transparent:ie}=P;S.setupLightsView(St),L===!0&&Et.setGlobalState(b.clippingPlanes,St),yt&&Ot.viewport(z.copy(yt)),vt.length>0&&er(vt,lt,St),qt.length>0&&er(qt,lt,St),ie.length>0&&er(ie,lt,St),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function io(P,lt,St,yt){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[yt.id]===void 0){let le=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[yt.id]=new ti(1,1,{generateMipmaps:!0,type:le?bi:Wn,minFilter:Xs,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let qt=S.state.transmissionRenderTarget[yt.id],ie=yt.viewport||z;qt.setSize(ie.z*b.transmissionResolutionScale,ie.w*b.transmissionResolutionScale);let Wt=b.getRenderTarget(),Kt=b.getActiveCubeFace(),he=b.getActiveMipmapLevel();b.setRenderTarget(qt),b.getClearColor(B),N=b.getClearAlpha(),N<1&&b.setClearColor(16777215,.5),b.clear(),dt&&Jt.render(St);let me=b.toneMapping;b.toneMapping=Bi;let Ce=yt.viewport;if(yt.viewport!==void 0&&(yt.viewport=void 0),S.setupLightsView(yt),L===!0&&Et.setGlobalState(b.clippingPlanes,yt),er(P,St,yt),ue.updateMultisampleRenderTarget(qt),ue.updateRenderTargetMipmap(qt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let we=0,Je=lt.length;we<Je;we++){let F=lt[we],{object:ht,geometry:xt,material:it,group:ft}=F;if(it.side===Re&&ht.layers.test(yt.layers)){let ut=it.side;it.side=Tn,it.needsUpdate=!0,so(ht,St,yt,xt,it,ft),it.side=ut,it.needsUpdate=!0,le=!0}}le===!0&&(ue.updateMultisampleRenderTarget(qt),ue.updateRenderTargetMipmap(qt))}b.setRenderTarget(Wt,Kt,he),b.setClearColor(B,N),Ce!==void 0&&(yt.viewport=Ce),b.toneMapping=me}function er(P,lt,St){let yt=lt.isScene===!0?lt.overrideMaterial:null;for(let vt=0,qt=P.length;vt<qt;vt++){let ie=P[vt],{object:Wt,geometry:Kt,group:he}=ie,me=ie.material;me.allowOverride===!0&&yt!==null&&(me=yt),Wt.layers.test(St.layers)&&so(Wt,lt,St,Kt,me,he)}}function so(P,lt,St,yt,vt,qt){U!==null&&vt.isNodeMaterial&&U.setObject(P,vt),P.onBeforeRender(b,lt,St,yt,vt,qt),P.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),vt.onBeforeRender(b,lt,St,yt,P,qt),vt.transparent===!0&&vt.side===Re&&vt.forceSinglePass===!1?(vt.side=Tn,vt.needsUpdate=!0,b.renderBufferDirect(St,lt,yt,vt,P,qt),vt.side=xs,vt.needsUpdate=!0,b.renderBufferDirect(St,lt,yt,vt,P,qt),vt.side=Re):b.renderBufferDirect(St,lt,yt,vt,P,qt),P.onAfterRender(b,lt,St,yt,vt,qt)}function Ps(P){let lt=0;for(let St of P)St.texture!==null&&lt++;return lt}function di(P,lt,St){lt.isScene!==!0&&(lt=Mt);let yt=ne.get(P),vt=S.state.lights,qt=S.state.shadowsArray,ie=vt.state.version,Wt=Ct.getParameters(P,vt.state,qt,lt,St,S.state.lightProbeGridArray),Kt=Ct.getProgramCacheKey(Wt),he=yt.programs;yt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?lt.environment:null,yt.fog=lt.fog;let me=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;yt.envMap=V.get(P.envMap||yt.environment,me),yt.envMapRotation=yt.environment!==null&&P.envMap===null?lt.environmentRotation:P.envMapRotation,he===void 0&&(P.addEventListener("dispose",be),he=new Map,yt.programs=he,yt.programVariants=new Map);let Ce=he.get(Kt);if(Ce!==void 0){if(yt.currentProgram===Ce&&yt.lightsStateVersion===ie)return pi(P,Wt),Ce}else Wt.uniforms=Ct.getUniforms(P),U!==null&&P.isNodeMaterial&&U.build(P,St,Wt),P.onBeforeCompile(Wt,b),Ce=Ct.acquireProgram(Wt,Kt),he.set(Kt,Ce),yt.uniforms=Wt.uniforms;let le=yt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(le.clippingPlanes=Et.uniform),pi(P,Wt),yt.needsLights=nr(P),yt.lightsStateVersion=ie,yt.needsLights&&(le.ambientLightColor.value=vt.state.ambient,le.sunLights.value=vt.state.sun,le.sunLightShadows.value=vt.state.sunShadow,le.directionalLights.value=vt.state.directional,le.directionalLightShadows.value=vt.state.directionalShadow,le.spotLights.value=vt.state.spot,le.spotLightShadows.value=vt.state.spotShadow,le.rectAreaLights.value=vt.state.rectArea,le.ltc_1.value=vt.state.rectAreaLTC1,le.ltc_2.value=vt.state.rectAreaLTC2,le.pointLights.value=vt.state.point,le.pointLightShadows.value=vt.state.pointShadow,le.hemisphereLights.value=vt.state.hemi,le.sunShadowMatrix.value=vt.state.sunShadowMatrix,le.sunShadowCascade.value=vt.state.sunShadowCascade,le.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,le.spotLightMatrix.value=vt.state.spotLightMatrix,le.spotLightMap.value=vt.state.spotLightMap,le.pointShadowMatrix.value=vt.state.pointShadowMatrix),yt.numLightProbeGrids=Ps(S.state.lightProbeGridArray),yt.currentProgram=Ce,yt.uniformsList=null,Ce}function ro(P,lt,St,yt,vt){let qt=ne.get(P),ie=qt.currentProgram.id+","+yt+","+vt,Wt=qt.programVariants.get(ie);return Wt===void 0?(Wt=di(P,lt,St),qt.programVariants.set(ie,Wt)):(qt.currentProgram=Wt,qt.uniformsList=null,qt.outputColorSpace=yt,qt.toneMapping=vt),Wt}function Vi(P){if(P.uniformsList===null){let lt=P.currentProgram.getUniforms();P.uniformsList=$r.seqWithValue(lt.seq,P.uniforms)}return P.uniformsList}function pi(P,lt){let St=ne.get(P);St.outputColorSpace=lt.outputColorSpace,St.batching=lt.batching,St.batchingColor=lt.batchingColor,St.instancing=lt.instancing,St.instancingColor=lt.instancingColor,St.instancingMorph=lt.instancingMorph,St.skinning=lt.skinning,St.morphTargets=lt.morphTargets,St.morphNormals=lt.morphNormals,St.morphColors=lt.morphColors,St.morphTargetsCount=lt.morphTargetsCount,St.numClippingPlanes=lt.numClippingPlanes,St.numIntersection=lt.numClipIntersection,St.vertexAlphas=lt.vertexAlphas,St.vertexTangents=lt.vertexTangents,St.toneMapping=lt.toneMapping}function ya(P,lt,St,yt,vt){lt.isScene!==!0&&(lt=Mt),ue.resetTextureUnits();let qt=lt.fog,ie=yt.isMeshStandardMaterial||yt.isMeshLambertMaterial||yt.isMeshPhongMaterial?lt.environment:null,Wt=X===null?b.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ie.workingColorSpace,Kt=yt.isMeshStandardMaterial||yt.isMeshLambertMaterial&&!yt.envMap||yt.isMeshPhongMaterial&&!yt.envMap,he=V.get(yt.envMap||ie,Kt),me=yt.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,Ce=!!St.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),le=!!St.morphAttributes.position,we=!!St.morphAttributes.normal,Je=!!St.morphAttributes.color,F=Bi;yt.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(F=b.toneMapping);let ht=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,xt=ht!==void 0?ht.length:0,it=ne.get(yt),ft=S.state.lights;if(L===!0&&(Z===!0||P!==q)){let Qt=P===q&&yt.id===W;Et.setState(yt,P,Qt)}let ut=!1,Rt=!1;yt.version===it.__version?it.needsLights&&it.lightsStateVersion!==ft.state.version||vt.isBatchedMesh&&it.batching===!1||!vt.isBatchedMesh&&it.batching===!0||vt.isBatchedMesh&&it.batchingColor===!0&&vt._colorsTexture===null||vt.isBatchedMesh&&it.batchingColor===!1&&vt._colorsTexture!==null||vt.isInstancedMesh&&it.instancing===!1||!vt.isInstancedMesh&&it.instancing===!0||vt.isSkinnedMesh&&it.skinning===!1||!vt.isSkinnedMesh&&it.skinning===!0||vt.isInstancedMesh&&it.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&it.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&it.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&it.instancingMorph===!1&&vt.morphTexture!==null||it.envMap!==he||yt.fog===!0&&it.fog!==qt||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Et.numPlanes||it.numIntersection!==Et.numIntersection)||it.vertexAlphas!==me||it.vertexTangents!==Ce||it.morphTargets!==le||it.morphNormals!==we||it.morphColors!==Je||it.morphTargetsCount!==xt||it.numLightProbeGrids!==Ps(S.state.lightProbeGridArray)?ut=!0:(it.outputColorSpace!==Wt||it.toneMapping!==F)&&(Rt=!0):(ut=!0,it.__version=yt.version);let gt=it.currentProgram;(ut===!0||Rt===!0)&&(gt=Rt===!0?ro(yt,lt,vt,Wt,F):di(yt,lt,vt),U&&yt.isNodeMaterial&&U.onUpdateProgram(yt,gt,it));let It=!1,zt=!1,Vt=!1,Ft=gt.getUniforms(),$t=it.uniforms;if(Ot.useProgram(gt.program)&&(It=!0,zt=!0,Vt=!0),yt.id!==W&&(W=yt.id,zt=!0),It||q!==P){Ot.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ft.setValue(Y,"projectionMatrix",P.projectionMatrix),Ft.setValue(Y,"viewMatrix",P.matrixWorldInverse);let ee=Ft.map.cameraPosition;ee!==void 0&&ee.setValue(Y,tt.setFromMatrixPosition(P.matrixWorld)),se.logarithmicDepthBuffer&&Ft.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&Ft.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),q!==P&&(q=P,zt=!0,Vt=!0)}if(it.needsLights&&(ft.state.sunShadowMap.length>0&&Ft.setValue(Y,"sunShadowMap",ft.state.sunShadowMap,ue),ft.state.directionalShadowMap.length>0&&Ft.setValue(Y,"directionalShadowMap",ft.state.directionalShadowMap,ue),ft.state.spotShadowMap.length>0&&Ft.setValue(Y,"spotShadowMap",ft.state.spotShadowMap,ue),ft.state.pointShadowMap.length>0&&Ft.setValue(Y,"pointShadowMap",ft.state.pointShadowMap,ue)),vt.isSkinnedMesh){Ft.setOptional(Y,vt,"bindMatrix"),Ft.setOptional(Y,vt,"bindMatrixInverse");let Qt=vt.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ft.setValue(Y,"boneTexture",Qt.boneTexture,ue))}vt.isBatchedMesh&&(Ft.setOptional(Y,vt,"batchingTexture"),Ft.setValue(Y,"batchingTexture",vt._matricesTexture,ue),Ft.setOptional(Y,vt,"batchingIdTexture"),Ft.setValue(Y,"batchingIdTexture",vt._indirectTexture,ue),Ft.setOptional(Y,vt,"batchingColorTexture"),vt._colorsTexture!==null&&Ft.setValue(Y,"batchingColorTexture",vt._colorsTexture,ue));let ye=St.morphAttributes;if((ye.position!==void 0||ye.normal!==void 0||ye.color!==void 0)&&nt.update(vt,St,gt),(zt||it.receiveShadow!==vt.receiveShadow)&&(it.receiveShadow=vt.receiveShadow,Ft.setValue(Y,"receiveShadow",vt.receiveShadow)),(yt.isMeshStandardMaterial||yt.isMeshLambertMaterial||yt.isMeshPhongMaterial)&&yt.envMap===null&&lt.environment!==null&&($t.envMapIntensity.value=lt.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=kv()),zt){if(Ft.setValue(Y,"toneMappingExposure",b.toneMappingExposure),it.needsLights&&va($t,Vt),qt&&yt.fog===!0&&Lt.refreshFogUniforms($t,qt),Lt.refreshMaterialUniforms($t,yt,j,at,S.state.transmissionRenderTarget[P.id]),it.needsLights&&it.numLightProbeGrids>0){let Qt=y,ee=0;for(let Te of S.state.lightProbeGridArray)Te.texture!==null&&(Qt.textures[ee]=Te.texture,Qt.min[ee]=Te.boundingBox.min,Qt.max[ee]=Te.boundingBox.max,Qt.resolution[ee]=Te.resolution,Qt.intensity[ee]=Te.intensity,ee++);for(let Te in Qt)Qt[Te].length=ee;$t.probesSH.value=Qt.textures,$t.probesMin.value=Qt.min,$t.probesMax.value=Qt.max,$t.probesResolution.value=Qt.resolution,$t.probesIntensity.value=Qt.intensity}$r.upload(Y,Vi(it),$t,ue)}if(yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&($r.upload(Y,Vi(it),$t,ue),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&Ft.setValue(Y,"center",vt.center),Ft.setValue(Y,"modelViewMatrix",vt.modelViewMatrix),Ft.setValue(Y,"normalMatrix",vt.normalMatrix),Ft.setValue(Y,"modelMatrix",vt.matrixWorld),yt.uniformsGroups!==void 0){let Qt=yt.uniformsGroups;for(let ee=0,Te=Qt.length;ee<Te;ee++){let Pe=Qt[ee];Zt.update(Pe,gt),Zt.bind(Pe,gt)}}return gt}function va(P,lt){P.ambientLightColor.needsUpdate=lt,P.sunLights.needsUpdate=lt,P.sunLightShadows.needsUpdate=lt,P.directionalLights.needsUpdate=lt,P.directionalLightShadows.needsUpdate=lt,P.pointLights.needsUpdate=lt,P.pointLightShadows.needsUpdate=lt,P.spotLights.needsUpdate=lt,P.spotLightShadows.needsUpdate=lt,P.rectAreaLights.needsUpdate=lt,P.hemisphereLights.needsUpdate=lt}function nr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(P,lt,St){let yt=ne.get(P);yt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,yt.__autoAllocateDepthBuffer===!1&&(yt.__useRenderToTexture=!1),ne.get(P.texture).__webglTexture=lt,ne.get(P.depthTexture).__webglTexture=yt.__autoAllocateDepthBuffer?void 0:St,yt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,lt){let St=ne.get(P);St.__webglFramebuffer=lt,St.__useDefaultFramebuffer=lt===void 0},this.setRenderTarget=function(P,lt=0,St=0){X=P,st=lt,Q=St;let yt=null,vt=!1,qt=!1;if(P){let Wt=ne.get(P);if(Wt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(Y.FRAMEBUFFER,Wt.__webglFramebuffer),z.copy(P.viewport),H.copy(P.scissor),K=P.scissorTest,Ot.viewport(z),Ot.scissor(H),Ot.setScissorTest(K),W=-1;return}else if(Wt.__webglFramebuffer===void 0)ue.setupRenderTarget(P);else if(Wt.__hasExternalTextures)ue.rebindTextures(P,ne.get(P.texture).__webglTexture,ne.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let me=P.depthTexture;if(Wt.__boundDepthTexture!==me){if(me!==null&&ne.has(me)&&(P.width!==me.image.width||P.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(P)}}let Kt=P.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(qt=!0);let he=ne.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(he[lt])?yt=he[lt][St]:yt=he[lt],vt=!0):P.samples>0&&ue.useMultisampledRTT(P)===!1?yt=ne.get(P).__webglMultisampledFramebuffer:Array.isArray(he)?yt=he[St]:yt=he,z.copy(P.viewport),H.copy(P.scissor),K=P.scissorTest}else z.copy(mt).multiplyScalar(j).round(),H.copy(et).multiplyScalar(j).round(),K=rt;if(St!==0&&(yt=D),Ot.bindFramebuffer(Y.FRAMEBUFFER,yt)&&Ot.drawBuffers(P,yt),Ot.viewport(z),Ot.scissor(H),Ot.setScissorTest(K),vt){let Wt=ne.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt.__webglTexture,St)}else if(qt){let Wt=lt;for(let Kt=0;Kt<P.textures.length;Kt++){let he=ne.get(P.textures[Kt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Kt,he.__webglTexture,St,Wt)}}else if(P!==null&&St!==0){let Wt=ne.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Wt.__webglTexture,St)}W=-1};function Is(P){let lt=ne.get(P);return(lt.__readFormat!==P.format||lt.__readType!==P.type)&&(lt.__readFormat=P.format,lt.__readType=P.type,lt.__formatReadable=se.textureFormatReadable(P.format),lt.__typeReadable=se.textureTypeReadable(P.type)),lt}this.readRenderTargetPixels=function(P,lt,St,yt,vt,qt,ie,Wt=0){if(!(P&&P.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=ne.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ie!==void 0&&(Kt=Kt[ie]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){let he=Ot.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt);try{let me=P.textures[Wt],Ce=me.format,le=me.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Wt);let we=Is(me);if(we.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}lt>=0&&lt<=P.width-yt&&St>=0&&St<=P.height-vt&&Y.readPixels(lt,St,yt,vt,kt.convert(Ce),kt.convert(le),qt)}finally{Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(P,lt,St,yt,vt,qt,ie,Wt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=ne.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ie!==void 0&&(Kt=Kt[ie]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(lt>=0&&lt<=P.width-yt&&St>=0&&St<=P.height-vt){let he=Ot.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt);let me=P.textures[Wt],Ce=me.format,le=me.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Wt);let we=Is(me);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.bufferData(Y.PIXEL_PACK_BUFFER,qt.byteLength,Y.STREAM_READ),Y.readPixels(lt,St,yt,vt,kt.convert(Ce),kt.convert(le),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,he);let F=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await bd(Y,F,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,qt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Je),Y.deleteSync(F),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,lt=null,St=0){let yt=Math.pow(2,-St),vt=Math.floor(P.image.width*yt),qt=Math.floor(P.image.height*yt),ie=lt!==null?lt.x:0,Wt=lt!==null?lt.y:0;ue.setTexture2D(P,0),Ot.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,St,0,0,ie,Wt,vt,qt),Ot.unbindTexture()},this.copyTextureToTexture=function(P,lt,St=null,yt=null,vt=0,qt=0){let ie,Wt,Kt,he,me,Ce,le,we,Je,F=P.isCompressedTexture?P.mipmaps[qt]:P.image;if(St!==null)ie=St.max.x-St.min.x,Wt=St.max.y-St.min.y,Kt=St.isBox3?St.max.z-St.min.z:1,he=St.min.x,me=St.min.y,Ce=St.isBox3?St.min.z:0;else{let Ft=Math.pow(2,-vt);ie=Math.floor(P.width*Ft),Wt=Math.floor(P.height*Ft),P.isDataArrayTexture?Kt=F.depth:P.isData3DTexture?Kt=Math.floor(F.depth*Ft):Kt=1,he=0,me=0,Ce=0}yt!==null?(le=yt.x,we=yt.y,Je=yt.z):(le=0,we=0,Je=0);let ht=kt.convert(lt.format),xt=kt.convert(lt.type),it;lt.isData3DTexture?(ue.setTexture3D(lt,0),it=Y.TEXTURE_3D):lt.isDataArrayTexture||lt.isCompressedArrayTexture?(ue.setTexture2DArray(lt,0),it=Y.TEXTURE_2D_ARRAY):(ue.setTexture2D(lt,0),it=Y.TEXTURE_2D),Ot.activeTexture(Y.TEXTURE0),Ot.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,lt.flipY),Ot.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),Ot.pixelStorei(Y.UNPACK_ALIGNMENT,lt.unpackAlignment);let ft=Ot.getParameter(Y.UNPACK_ROW_LENGTH),ut=Ot.getParameter(Y.UNPACK_IMAGE_HEIGHT),Rt=Ot.getParameter(Y.UNPACK_SKIP_PIXELS),gt=Ot.getParameter(Y.UNPACK_SKIP_ROWS),It=Ot.getParameter(Y.UNPACK_SKIP_IMAGES);Ot.pixelStorei(Y.UNPACK_ROW_LENGTH,F.width),Ot.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,F.height),Ot.pixelStorei(Y.UNPACK_SKIP_PIXELS,he),Ot.pixelStorei(Y.UNPACK_SKIP_ROWS,me),Ot.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ce);let zt=P.isDataArrayTexture||P.isData3DTexture,Vt=lt.isDataArrayTexture||lt.isData3DTexture;if(P.isDepthTexture){let Ft=ne.get(P),$t=ne.get(lt),ye=ne.get(Ft.__renderTarget),Qt=ne.get($t.__renderTarget);Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,ye.__webglFramebuffer),Ot.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let ee=0;ee<Kt;ee++)zt&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ne.get(P).__webglTexture,vt,Ce+ee),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ne.get(lt).__webglTexture,qt,Je+ee)),Y.blitFramebuffer(he,me,he+ie,me+Wt,le,we,le+ie,we+Wt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(vt!==0||P.isRenderTargetTexture||ne.has(P)){let Ft=ne.get(P),$t=ne.get(lt);Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,k),Ot.bindFramebuffer(Y.DRAW_FRAMEBUFFER,G);for(let ye=0;ye<Kt;ye++)zt?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ft.__webglTexture,vt,Ce+ye):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ft.__webglTexture,vt),Vt?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,$t.__webglTexture,qt,Je+ye):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,$t.__webglTexture,qt),vt!==0?Y.blitFramebuffer(he,me,he+ie,me+Wt,le,we,le+ie,we+Wt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Vt?Y.copyTexSubImage3D(it,qt,le,we,Je+ye,he,me,ie,Wt):Y.copyTexSubImage2D(it,qt,le,we,he,me,ie,Wt);Ot.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Vt?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D(it,qt,le,we,Je,ie,Wt,Kt,ht,xt,F.data):lt.isCompressedArrayTexture?Y.compressedTexSubImage3D(it,qt,le,we,Je,F.width,F.height,Kt,ht,F.data):Y.texSubImage3D(it,qt,le,we,Je,ie,Wt,Kt,ht,xt,F):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,qt,le,we,ie,Wt,ht,xt,F.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,qt,le,we,F.width,F.height,ht,F.data):Y.texSubImage2D(Y.TEXTURE_2D,qt,le,we,ie,Wt,ht,xt,F);Ot.pixelStorei(Y.UNPACK_ROW_LENGTH,ft),Ot.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ut),Ot.pixelStorei(Y.UNPACK_SKIP_PIXELS,Rt),Ot.pixelStorei(Y.UNPACK_SKIP_ROWS,gt),Ot.pixelStorei(Y.UNPACK_SKIP_IMAGES,It),qt===0&&lt.generateMipmaps===!0&&lt.mipmapsAutoUpdate===!0&&Y.generateMipmap(it),Ot.unbindTexture()},this.initRenderTarget=function(P){ne.get(P).__webglFramebuffer===void 0&&ue.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ue.setTextureCube(P,0):P.isData3DTexture?ue.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ue.setTexture2DArray(P,0):ue.setTexture2D(P,0),Ot.unbindTexture()},this.resetState=function(){st=0,Q=0,X=null,Ot.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var fp={type:"change"},Iu={type:"start"},pp={type:"end"},Fc=new Ki,dp=new Bn,Hv=Math.cos(70*un.DEG2RAD),xn=new J,qn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pu=1e-6,Bc=class extends jo{constructor(t,e=null){super(t,e),this.state=Ge.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Qn,this._lastTargetPosition=new J,this._quat=new Qn().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ms,this._sphericalDelta=new ms,this._scale=1,this._panOffset=new J,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new J,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vv.bind(this),this._onPointerDown=Gv.bind(this),this._onPointerUp=Wv.bind(this),this._onContextMenu=Kv.bind(this),this._onMouseWheel=Yv.bind(this),this._onKeyDown=Zv.bind(this),this._onTouchStart=$v.bind(this),this._onTouchMove=Jv.bind(this),this._onMouseDown=Xv.bind(this),this._onMouseMove=qv.bind(this),this._interceptControlDown=jv.bind(this),this._interceptControlUp=Qv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ge.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(fp),this.update(),this.state=Ge.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;xn.copy(e).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=qn:n>Math.PI&&(n-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=xn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new J(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new J(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<Hv?this.object.lookAt(this.target):(dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(dp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Pu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pu||this._lastTargetPosition.distanceToSquared(this.target)>Pu?(this.dispatchEvent(fp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xn.setFromMatrixColumn(e,0),xn.multiplyScalar(-t),this._panOffset.add(xn)}_panUp(t,e){this.screenSpacePanning===!0?xn.setFromMatrixColumn(e,1):(xn.setFromMatrixColumn(e,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(t),this._panOffset.add(xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Gv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Wv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pp),this.state=Ge.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Xv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ge.DOLLY;break;case gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ge.ROTATE}break;case gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Iu)}function qv(i){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(i.preventDefault(),this.dispatchEvent(Iu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pp))}function Zv(i){this.enabled!==!1&&this._handleKeyDown(i)}function $v(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1){this.state=Ge.NONE;break}this._handleTouchStartRotate(i),this.state=Ge.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1){this.state=Ge.NONE;break}this._handleTouchStartPan(i),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ge.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Iu)}function Jv(i){switch(this._trackPointer(i),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ge.NONE}}function Kv(i){this.enabled!==!1&&i.preventDefault()}function jv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _e={w:1316,d:944},kc=-31,Sn=205,mp=260,Hc=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],Zs=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],$s=[{id:"wejsciowe",hinge:[792.5,862],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Ms={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},ci=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:90,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],wi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912]},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],progi:[[804,730,814,800]]}],gp=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],fa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},Yn={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},Nn={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Be={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},Xe={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},yn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[33,462,123,551],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},kn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},mats:{leaves:[710,584,788,626],entrance:[704,803,784,857]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},da={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},_p=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Lu=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd"],xp=[[826,-190,1266,0,-2],[826,-225,1266,-190,-11.5],[826,-260,1266,-225,-21],[383.5,894,932.5,951,-4.5],[383.5,951,932.5,979,-19]],pa={x:[383.5,932.5],levels:[[894,952,-2,-16.5,4],[952,981,-16.5,kc,2]],skirting:8},Zn={over:60,soffit:233,fascia:270,pitch:30,chimney:[551,575,613,620],chimneyTop:596},cn={x0:383.5,x1:932.5,y:894},zc=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Js=(()=>{let i=Zn.over/2,t=zc(-i,_e.w+i,4),e=-i,n=_e.d+i,s=_e.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],a)=>({n:a+1,x:r,y:o,group:[0,3,5,8].includes(a)?"halogen_rogi":"halogen_srodki"}))})(),yp=(()=>{let t=_e.d+15,e=cn.y+15,n=cn.x1-15,s=cn.x0+15;return[...zc(_e.w+15,n,9).map(r=>({x:r,y:t})),...zc(n,s,12).map(r=>({x:r,y:e})),...zc(s,-15,9).map(r=>({x:r,y:t}))]})(),Gc=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=Zn.over+3,e=[[-t,-t],[_e.w+t,-t],[_e.w+t,_e.d+t],[-t,_e.d+t]],n=[];return e.forEach(([s,r],o)=>{let[a,l]=e[(o+1)%4],c=Math.round(Math.hypot(a-s,l-r)/20);for(let u=0;u<c;u++)n.push({x:s+(a-s)*u/c,y:r+(l-r)*u/c,len:i[n.length%i.length]})}),n})(),Vc=["halogen_rogi","halogen_srodki","led_front","sople"];{let i=(n,s)=>{for(let[r,o]of s){if(!xe[n].includes(r))throw new Error(`Inna wersja three: ${n}`);xe[n]=xe[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Un(i,t,e,n){let s=new $o(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(a=>a/255),ge),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,a){s.visible=r,s.color.setRGB(...o.map(l=>l/255),ge),s.intensity=a,s.shadow.needsUpdate=!0}}}function Wc(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var Du=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new En(n);return s.colorSpace=ge,s.anisotropy=8,s};function vp({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),a=n(13214546,{roughness:.3,metalness:.4}),l=(b,T,U,D,k,G,st)=>i(new Ne(b,T,U,28),D,k,G+U/2,st),c=(b,T,U,D,k,G=1,st=1,Q=1)=>i(new qe(b,24,16).scale(G,st,Q),T,U,D,k),u=(b,T,U,D,[k,G],st,Q,X)=>{let W=[];for(let z=0;z<D;z++){let H=r()*Math.PI*2,K=k+r()*(G-k),B=st*(.2+r()*.8),N=-Math.sin(H),O=Math.cos(H),at=j=>[b+Math.cos(H)*(1+B*j*j),T+K*(j-.18*j*j*B/st),U+Math.sin(H)*(1+B*j*j)];for(let j=0;j<5;j++){let pt=at(j/5),ct=at((j+1)/5),mt=Q*(1-j/5),et=Q*(1-(j+1)/5),rt=[pt[0]-N*mt,pt[1],pt[2]-O*mt],C=[pt[0]+N*mt,pt[1],pt[2]+O*mt],I=[ct[0]+N*et,ct[1],ct[2]+O*et],L=[ct[0]-N*et,ct[1],ct[2]-O*et];W.push(...rt,...C,...I,...rt,...I,...L)}}let q=new De;q.setAttribute("position",new ce(W,3)),q.computeVertexNormals(),i(q,X)},h=n(5073724,{side:Re}),f=n(3360570,{side:Re}),[p,d,v,m]=Yn.shelf.rect,[g,x,E]=Yn.shelf.trays.map(b=>b+1),y=(d+m)/2;{let b=v-11;l(6,5,12,o,b,E,y),u(b,E+11,y,70,[38,72],13,.45,h);for(let[T,U,D]of[[7,-8,74],[-10,-4,70]])e([b,E+11,y],[b+T,E+D-8,y+U],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+T*1.08,E+D,y+U*1.08,1,3.6,1)}{let b=p+7.5;l(3.6,3.6,9,n(10119989,{roughness:.5}),b,E,y-3),l(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,E,y-3).castShadow=!1,l(2.6,2.6,2,n(12159573),b,E+12,y-3)}t([p+5,d+3,v-5,m-3],x,x+.8,n(5600636,{roughness:1})),l(4.6,3.8,7,o,(p+v)/2,x+.8,y),u((p+v)/2,x+7.5,y,26,[6,10],5,.8,f);{let b=p+9,T=y-5;l(3.2,2.8,5,o,b,g,T),e([b,g+5,T],[b+1,g+13,T],.3,h);for(let[U,D,k]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+U,g+D,T+k,1,.7,1),c(.8,n(11026268),b+U,g+D+1,T+k)}{let b=v-9,T=y+3;l(3.6,3.6,.6,o,b,g,T),i(new ln(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,T),c(5,n(3422011,{roughness:1}),b,g+4.9,T,1,.9,1)}{let{rect:[b,,T,U],top:D}=Yn.vanity,k=(b+T)/2+12,G=U-5,st=new Se({roughness:.3,map:Du(256,256,(Q,X,W)=>{Q.fillStyle="#19181a",Q.fillRect(0,0,X,W);for(let q=0;q<7;q++){let z=r()*X,H=r()*W;Q.beginPath(),Q.moveTo(z,H);for(let K=0;K<6;K++)Q.lineTo(z+=(r()-.3)*50,H+=(r()-.4)*50);Q.strokeStyle=q%3?"#b98f45":"#d8d2c8",Q.lineWidth=1.5+r()*2.5,Q.stroke()}})});l(3.4,3.4,13,st,k,D,G),l(1.4,1.4,2,a,k,D+13,G),l(.5,.5,3,a,k,D+15,G),e([k,D+18,G+1],[k,D+17.6,G-4],.6,a)}let[w,S,_]=fa.rect,M=fa.h,A=(w+_)/2;{let b=S+11;l(6.2,6.2,9,a,A,M,b),l(6.5,6.5,2,a,A,M+8,b);let T=M+10;t([A-3,b-3,A+3,b+3],T+.4,T+3.5,n(12618302,{roughness:.4})),t([A-3.4,b-3.4,A+3.4,b+3.4],T,T+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,l(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),A,T+8.5,b);for(let[U,D]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([A,T+3,b],[A+U,T+22,b+D],.22,n(12618318))}{let b=S+26,T=42,U=20,D=_-7,k=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[T,9.5],[31,2],[31,6]],G=new Ue(k.map(q=>new Tt(...q))),st=q=>q.rotateY(-Math.PI/2),Q=n(12853279,{roughness:.5});i(st(new Ze(G,{depth:2,bevelEnabled:!1})),Q,D,M,b),t([D-2,b+3,D,b+7],M,M+7,Q),t([D-2,b+26,D,b+30],M,M+7,Q);let X=new Se({transparent:!0,roughness:.6,depthWrite:!1,map:Du(840,400,q=>{q.textAlign="center",q.lineJoin="round",q.strokeStyle="#c4201f",q.fillStyle="#f4efe8",q.font="italic bold 170px Georgia, serif",q.lineWidth=34,q.strokeText("Santa",330,142),q.fillText("Santa",330,142),q.font="bold 84px Arial, sans-serif",q.fillText("Stop here!",350,228)})});i(st(new tn(T,U)),X,D-2.15,M+U/2,b+T/2).castShadow=!1;let W=n(16447212,{roughness:.3});for(let[q,z]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,W,D-2.3,M+z,b+q)}{let{y:b,z:T,w:U,h:D}=Yn.wallArt,k=Yn.room[0]+.5,G=new Se({roughness:.8,map:Du(520,560,(X,W,q)=>{X.fillStyle="#27474a",X.fillRect(0,0,W,q),X.fillStyle="#d9bd8e",X.fillRect(10,10,W-20,q-20);let z=(B,N,O,at)=>{X.fillStyle=at;for(let j of[0,Math.PI/4])X.save(),X.translate(B,N),X.rotate(j),X.fillRect(-O,-O,2*O,2*O),X.restore()},H=46;for(let B=36;B<W-20;B+=H*.96)for(let N=36;N<q-20;N+=H*.97){if(B>80&&B<W-80&&N>80&&N<q-80)continue;let O=(Math.round(B/H)+Math.round(N/H))%2;z(B,N,13,O?"#1f5a60":"#8a6a45"),z(B,N,6,"#e7d1a8")}X.fillStyle="#e6cfa4",X.fillRect(74,74,W-148,q-148),X.strokeStyle="#9c7a4d",X.lineWidth=3,X.strokeRect(74,74,W-148,q-148);for(let B=130;B<q-100;B+=34)X.beginPath(),X.moveTo(78,B),X.lineTo(W-78,B),X.globalAlpha=.35,X.stroke(),X.globalAlpha=1;let K=W/2;X.beginPath(),X.moveTo(K-72,q-118),X.lineTo(K-72,250),X.arc(K,250,72,Math.PI,0),X.lineTo(K+72,q-118),X.closePath(),X.fillStyle="#b4c1c7",X.fill(),X.lineWidth=12,X.strokeStyle="#2c2a28",X.stroke(),X.fillStyle="#6b4c2c",X.font="bold 34px Georgia, serif",X.textAlign="center",X.fillText("TUNISIA",K,q-84)})}),st=X=>X*U/520,Q=n(11571039);t([k,b-U/2,k+1.2,b+U/2],T-D/2,T+D/2,Q),i(new tn(U,D).rotateY(Math.PI/2),G,k+1.3,T,b).castShadow=!1,t([k+1.2,b-st(115),k+3.4,b+st(115)],T+D/2-st(150),T+D/2-st(112),n(3116966,{roughness:.6}));for(let[X,W]of[[-1,10119740],[1,2382430]]){let q=i(new He(.4,st(250),st(72)).translate(0,0,X*st(36)),n(W),k+1.6,T-st(52),b+X*st(76));q.rotation.y=X*1.05}}}var t1=Array.from({length:13},(i,t)=>new oe().setHSL(t/12,1,.55)),e1=.62,n1=34;function Mp({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(N,O)=>{let at=t(N,O);return r.has(at)||r.set(at,at.clone()),r.get(at)},a=new Le;a.userData.tap=["room","wc"],i.add(a);let l=(N,O,at=0,j=0,pt=0,ct=a)=>{let mt=new ke(N,O);return mt.position.set(at,j,pt),mt.castShadow=mt.receiveShadow=!0,ct.add(mt),mt},c=([N,O,at,j],pt,ct,mt,et)=>l(new He(at-N,ct-pt,j-O),mt,(N+at)/2,(pt+ct)/2,(O+j)/2,et),u=([N,O,at,j],[pt,ct,mt,et],rt,C,I)=>{let L=new Ue([[N,-O],[at,-O],[at,-j],[N,-j]].map(Z=>new Tt(...Z)));return L.holes.push(new wn([[pt,-ct],[mt,-ct],[mt,-et],[pt,-et]].map(Z=>new Tt(...Z)))),l(new Ze(L,{depth:C-rt,bevelEnabled:!1}).rotateX(-Math.PI/2),I,0,rt)},h=(N,O,at,j,pt)=>{let ct=new J(...N),mt=new J(...O),et=l(new Ne(at,at,ct.distanceTo(mt),12),j,0,0,0,pt);return et.position.copy(ct).add(mt).multiplyScalar(.5),et.quaternion.setFromUnitVectors(new J(0,1,0),mt.sub(ct).normalize()),et},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:N,y:O,len:at,width:j,top:pt}=Yn.toilet,ct=[],mt=at*.45;ct.push([0,-j*.46]);for(let tt=0;tt<=24;tt++){let ot=-Math.PI/2+Math.PI*tt/24;ct.push([mt+Math.cos(ot)*(at-mt),Math.sin(ot)*j/2])}ct.push([0,j*.46]);let et=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[pt-5,.97,.98]],rt=ct.length,C=[],I=[];for(let[tt,ot,Mt]of et)for(let[dt,bt]of ct)C.push(N-dt*ot,tt,O+bt*Mt);for(let tt=0;tt<et.length-1;tt++)for(let ot=0;ot<rt;ot++){let Mt=tt*rt+ot,dt=tt*rt+(ot+1)%rt;I.push(Mt,dt,Mt+rt,dt,dt+rt,Mt+rt)}for(let tt=1;tt<rt-1;tt++)I.push(0,tt+1,tt);let L=new De;L.setAttribute("position",new ce(C,3)),L.setIndex(I),L.computeVertexNormals(),l(L,o(15987180,{roughness:.25,side:Re}));let Z=(tt,ot,Mt)=>l(new Ze(new Ue(ct.map(([dt,bt])=>new Tt(N-1.5-dt*tt,-(O+bt*tt)))),{depth:Mt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,ot);Z(.96,pt-4.4,1.2),Z(.97,pt-1.6,1.4);let $=Yn.flush;c([N-1,O-$.w/2,N,O+$.w/2],$.z-$.h/2,$.z+$.h/2,p),c([N-1.5,O-$.w/2+2,N-1,O+2.6],$.z-$.h/2+2,$.z+$.h/2-2,d),c([N-1.5,O+3.2,N-1,O+$.w/2-2],$.z-$.h/2+2,$.z+$.h/2-2,d)}{let{rect:[N,O,at,j],bottom:pt,top:ct}=Yn.vanity,mt=(N+at)/2,et=[N+5,O+4.5,at-5,j-10],rt=o(3420984,{roughness:.3});u([N+1,O+1,at-1,j],et,pt,ct-4,rt),u([N,O,at,j],et,ct-4,ct,f);let C=new He(et[2]-et[0],11,et[3]-et[1]);l(C,o(15987180,{roughness:.25,side:Tn}),(et[0]+et[2])/2,ct-5.6,(et[1]+et[3])/2).castShadow=!1,l(new Ne(2.6,2.6,.8,24),p,mt,ct-10.6,(et[1]+et[3])/2),c([N+1,O+.8,at-1,O+1.1],ct-16.3,ct-15.7,d),h([mt-8,ct-19,O-1],[mt+8,ct-19,O-1],.6,p);for(let I of[-7,7])h([mt+I,ct-19,O-1],[mt+I,ct-19,O+1],.4,p);l(new Ne(2.2,2.4,9,20),p,mt,ct+4.5,j-5),h([mt,ct+6,j-5],[mt,ct+5,j-16],1.1,p),h([mt,ct+9.5,j-5],[mt,ct+12,j-11],.8,p)}{let{rect:[N,O,at,j],h:pt,trays:ct}=Yn.shelf,mt=o(13082472,{roughness:.6}),et=1.8;for(let rt of[N,at-et])c([rt,O,rt+et,O+et],0,pt-et,mt),c([rt,j-et,rt+et,j],0,pt-et,mt),c([rt,O,rt+et,j],pt-et,pt,mt);for(let rt of ct){let C=[N+et,O+1,at-et,j-1];c(C,rt,rt+1,d),u(C,[C[0]+1,C[1]+1,C[2]-1,C[3]-1],rt+1,rt+6,d)}}let v=new Le;v.userData.tap=["lamp","lustro_wc"],v.userData.wall=[1,Yn.mirror.wall],i.add(v);let{x:m,z:g,r:x,hook:E,wall:y}=Yn.mirror,w=x-2.6,S=w-.7,_=2.4,M=5,A=N=>N.rotateY(Math.PI);l(new Ne(x-.6,x-.6,_-.2,64).rotateX(Math.PI/2),d,m,g,y-_/2,v),l(A(new Mi(w,96)),o(11846087,{roughness:.12}),m,g,y-_,v);let b=new Ue().absarc(0,0,x,0,Math.PI*2);b.holes.push(new wn().absarc(0,0,w,0,Math.PI*2,!0)),l(new Ze(b,{depth:M-_+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,y-M,v);let T=new Ne(S,w,M-_-.3,96,1,!0).rotateX(Math.PI/2);T.setAttribute("color",new ce(new Float32Array(T.attributes.position.count*3).fill(1),3)),l(T,new Ln({vertexColors:!0,toneMapped:!1,side:Re}),m,g,y-(M+_)/2+.1,v).castShadow=!1;for(let N of[-1,1])h([m,E,y-1.5],[m+N*x*.86,g+x*.5,y-1.5],.6,d,v);l(new Ne(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,E,y-2,v);let U=document.createElement("canvas");U.width=U.height=256;let D=U.getContext("2d"),k=new En(U);k.colorSpace=ge;let G=new ke(A(new Mi(S,96)),new Ln({map:k,transparent:!0,depthWrite:!1,toneMapped:!1}));G.position.set(m,g,y-_-.15),v.add(G);let st=(N,O,at=1)=>{let j=O?[new oe().setRGB(...O.map(I=>I/255),ge)]:t1,pt=I=>{let L=I*(j.length-1),Z=Math.min(Math.floor(L),Math.max(0,j.length-2));return j.length===1?j[0]:j[Z].clone().lerp(j[Z+1],L-Z)},ct=T.attributes.color,mt=T.attributes.position,et=new oe(14276562);for(let I=0;I<ct.count;I++){let L=N?pt((Math.atan2(mt.getY(I),mt.getX(I))/(2*Math.PI)+1)%1):et;ct.setXYZ(I,L.r,L.g,L.b)}if(ct.needsUpdate=!0,G.visible=N,!N)return;D.globalCompositeOperation="source-over",D.clearRect(0,0,256,256);let rt=D.createConicGradient(Math.PI,128,128);for(let I=0;I<=12;I++)rt.addColorStop(I/12,`#${pt(I/12).getHexString()}`);D.fillStyle=rt,D.fillRect(0,0,256,256),D.globalCompositeOperation="destination-in";let C=D.createRadialGradient(128,128,0,128,128,128);C.addColorStop(0,"rgba(0,0,0,.03)"),C.addColorStop(.55,"rgba(0,0,0,.12)"),C.addColorStop(.82,"rgba(0,0,0,.42)"),C.addColorStop(1,"rgba(0,0,0,1)"),D.fillStyle=C,D.fillRect(0,0,256,256),G.material.opacity=.35+.65*at,k.needsUpdate=!0};st(!1),vp({add:l,box:c,rod:h,mat:o});let{x:Q,y:X,r:W}=Yn.plafon,q=new Se({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),z=l(new Ne(W,W-1.5,6,48),q,Q,e-4,X);z.castShadow=!1,l(new ln(W,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),Q,e-1,X).castShadow=!1;let H=Un(i,Q,e-12,X),K=Wc(()=>[...r.values(),...s]);return{setLamp:st,setPlafon:(N,O,at=1)=>{H.set(N,O,n1*(.3+.7*at)),K(N?n.eye("wc",1/e1-1):1),q.emissive.setRGB(...O.map(j=>j/255),ge),q.emissiveIntensity=N?.6+.6*at:0,q.opacity=N?.8:.45},refreshShadows:H.refresh}}var ma=new J;function hi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ma.copy(t),ma[n]=0,ma.normalize();let c=.5*o/(o+a),u=1-ma.angleTo(i)/l;return Math.sign(ma[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Ss=class i extends He{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new J,c=new J,u=new J(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,v=new J,m=.5/o;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:v.set(1,0,0),p[x+0]=hi(v,c,"z","y",r,n),p[x+1]=1-hi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),p[x+0]=1-hi(v,c,"z","y",r,n),p[x+1]=1-hi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),p[x+0]=1-hi(v,c,"x","z",r,t),p[x+1]=hi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[x+0]=1-hi(v,c,"x","z",r,t),p[x+1]=1-hi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[x+0]=1-hi(v,c,"x","y",r,t),p[x+1]=1-hi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),p[x+0]=hi(v,c,"x","y",r,t),p[x+1]=1-hi(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var nn=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new En(n);return s.colorSpace=ge,s.anisotropy=8,s};function ui({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(A,b)=>{let T=t(A,b);return s.has(T)||s.set(T,T.clone()),s.get(T)},a=(A,b={})=>{let T=new Se({map:A,emissiveMap:A,emissive:0,roughness:.95,...b});return r.push(T),T},l=new Le;l.userData.tap=["room",n],i.add(l);let c=(A,b,T=0,U=0,D=0,k=l)=>{let G=new ke(A,b);return G.position.set(T,U,D),G.castShadow=G.receiveShadow=!0,k.add(G),G},u=([A,b,T,U],D,k,G,st=0,Q=l)=>c(st?new Ss(T-A,k-D,U-b,4,st):new He(T-A,k-D,U-b),G,(A+T)/2,(D+k)/2,(b+U)/2,Q),h=(A,b,T,U,D,k,G,st)=>c(new Ne(A,b,T,28),U,D,k+T/2,G,st),f=(A,b,T,U,D)=>{let k=new J(...A),G=new J(...b),st=c(new Ne(T,T,k.distanceTo(G),8),U,0,0,0,D);return st.position.copy(k).add(G).multiplyScalar(.5),st.quaternion.setFromUnitVectors(new J(0,1,0),G.sub(k).normalize()),st},p=(A,b,T,U,D,k,G,st)=>{let Q=new qe(1,40,24),X=Q.attributes.position,W=z=>Math.sign(z)*Math.abs(z)**.45;for(let z=0;z<X.count;z++){let H=X.getX(z),K=X.getY(z),B=X.getZ(z),N=Math.hypot(H,B)||1,O=Math.max(Math.abs(H),Math.abs(B))/N||1,at=H/N*N**.6/O**.8,j=B/N*N**.6/O**.8;X.setXYZ(z,at*A/2,W(K)*Math.abs(K)**.35*T/2,j*b/2),Q.attributes.uv.setXY(z,at/2+.5,j/2+.5)}Q.computeVertexNormals();let q=c(Q,U,D,k,G);return q.rotation.z=st,q},d=([A,b,T,U],D,k,G,st,Q,X)=>{let W=(H,K,B)=>{let N=new H,[O,at,j,pt]=[A+K,b+K,T-K,U-K];return N.moveTo(O+B,at),N.lineTo(j-B,at),N.quadraticCurveTo(j,at,j,at+B),N.lineTo(j,pt-B),N.quadraticCurveTo(j,pt,j-B,pt),N.lineTo(O+B,pt),N.quadraticCurveTo(O,pt,O,pt-B),N.lineTo(O,at+B),N.quadraticCurveTo(O,at,O+B,at),N},q=(H,K,B)=>c(new Ze(H,{depth:B-K,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),X,0,B,0);q(W(Ue,.4,Q),D,G);let z=W(Ue,0,Q);z.holes.push(W(wn,st,Math.max(Q-st*.4,1))),q(z,D,k)},v=A=>{let b=o(12169896,{roughness:.7});for(let{n:T,at:U,span:[D,k],open:G,color:st,tile:Q,joint:X=D}of A){let W=Q||o(st,{roughness:.95,side:Re}),q=G?.[3]||0,z=T==="n"||T==="s",H=T==="s"||T==="e"?1:-1,K=e-.2,B=[[D,0]];G&&!q&&B.push([G[0],0],[G[0],G[2]??Sn],[G[1],G[2]??Sn],[G[1],0]),B.push([k,0],[k,K],[D,K]);let N=L=>L.map(Z=>new Tt(...Z)),O=new Ue(N(B));q&&O.holes.push(new wn(N([[G[0],q],[G[0],G[2]],[G[1],G[2]],[G[1],q]])));let at=new ai(O),{position:j,normal:pt,uv:ct}=at.attributes,mt=U+H*.4;for(let L=0;L<j.count;L++){let Z=j.getX(L),$=j.getY(L);Q&&ct.setXY(L,(Z-X)/Q.userData.w,$/Q.userData.h),z?(j.setXYZ(L,Z,$,mt),pt.setXYZ(L,0,0,H)):(j.setXYZ(L,mt,$,Z),pt.setXYZ(L,H,0,0))}let et=[z?1:0,U],rt=c(at,W);rt.castShadow=!1,rt.userData.wall=et;let C=(L,Z,$,tt,ot,Mt)=>{let[dt,bt]=[U,U+H*$].sort((Bt,Nt)=>Bt-Nt),Y=u(z?[L,dt,Z,bt]:[dt,L,bt,Z],tt,ot,Mt);Y.castShadow=!1,Y.userData.wall=et};if(C(D,k,2.5,e-5,e-.3,o(15855596,{roughness:.45})),Q)continue;let I=8;for(let[L,Z]of G&&!q?[[D,G[0]-I],[G[1]+I,k]]:[[D,k]])Z>L&&C(L,Z,1.4,.3,6,b)}},m=(A,b,T,U)=>c(new Ze(new Ue(A.map(D=>new Tt(...D))),{depth:T-b,bevelEnabled:!1}).rotateX(Math.PI/2),U,0,T,0),g=(A,b,T,U,D,k,G,st,Q=1.5)=>{let X=A==="s"||A==="e"?1:-1,W=A==="s"||A==="n",[q,z]=[b+X*.5,b+X*2].sort((B,N)=>B-N);u(W?[T-D/2,q,T+D/2,z]:[q,T-D/2,z,T+D/2],U-k/2,U+k/2,G);let H=new tn(D-2*Q,k-2*Q).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[A]),K=b+X*2.1;c(H,st,W?T:K,U,W?K:T).castShadow=!1},x=(A,b)=>{let T=new Le;return T.userData.wall=[A,b],l.add(T),T},E=({rod:[A,b],z:T,span:[U,D],bottom:k},G,st,Q,X)=>{let W=x(1,G),q=G+st*9,z=T-9,H=(z-k)/3;f([A,T,q],[b,T,q],1.1,X,W);for(let K of[A,b])c(new qe(2.4,14,10),X,K,T,q,W);for(let K=0;K<9;K++){let B=U+3+(D-U-6)*K/8;u([B-2.5,q-1.3,B+2.5,q+1.3],z-.5,T+1.3,Q,0,W)}for(let K=0;K<3;K++)u([U,q-.6-K*.5,D,q+.6+K*.5],z-(K+1)*H+.4,z-K*H,Q,0,W);u([U,q-2.6,D,q+2.6],k-3,k+4,Q,1.2,W)},y=(A,b,T)=>{u([A-3,T-11,A+3,T+11],b,b+7.6,o(15855596,{roughness:.45}),1);let U=nn(128,40,D=>{D.fillStyle="#05070c",D.fillRect(0,0,128,40),D.fillStyle="#31b8ff",["111101101101111","010110010010111","000010000010000","111001111100111","111101111001111"].forEach((k,G)=>[...k].forEach((st,Q)=>st==="1"&&D.fillRect(16+G*20+Q%3*5,7+Math.floor(Q/3)*5,4,4))),D.fillStyle="#ff4a3d",D.fillRect(100,34,18,3)});c(new tn(20,6).rotateY(Math.PI/2),new Ln({map:U,toneMapped:!1}),A+3.1,b+3.8,T).castShadow=!1},w=(A,b,T,U,D=29)=>{for(let k=0;k<5;k++){let G=k*1.2566+.3,st=A+Math.cos(G)*D,Q=b+Math.sin(G)*D;f([A,12,b],[st,7.5,Q],1.8,T),c(new qe(3,12,10),U,st,3.4,Q)}h(2.4,2.4,32,T,A,10,b)},S=()=>[...s.values(),...r],_;return{group:l,onWall:x,mat:o,textured:a,add:c,tub:d,box:u,cyl:h,rod:f,cushion:p,prism:m,picture:g,blind:E,pixelClock:y,starBase:w,paintWalls:v,materials:S,respond:(A,b,T=[])=>{_??=[...S().map(U=>[U,U.color.clone(),!0]),...T.map(U=>[U,U.color.clone(),!1])];for(let[U,D,k]of _)U.color.copy(D).multiplyScalar(A),k&&U.emissive.copy(D).multiply(b)}}}var Gi=(i,t)=>{let e=new oe(0,0,0),n=new oe;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(a=>a/255),ge).multiplyScalar(o*t));return e};function Sp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:a,add:l,box:c,cyl:u,rod:h,cushion:f,paintWalls:p,pixelClock:d,materials:v}=ui({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,x=o(15855596,{roughness:.45}),E=o(4396863,{roughness:.12,metalness:.15}),y=o(12896203,{roughness:.3,metalness:.4}),w=o(1513242,{roughness:.35}),[S,_,M,A]=Nn.room;p(Nn.walls);{let{y:z,w:H,len:K,head:B}=Nn.bed,N=z-H/2,O=z+H/2,at=M-B,j=at-K;c([j-4,N-4,at,N],12,36,x),c([j-4,O,at,O+4],12,36,x),c([j-4,N,j,O],12,36,x),c([j+6,N+6,at-6,O-6],.3,12,w),c([j,N,at,O],20,50,o(8358540,{roughness:1}),5),c([at,N+9,M-1,O-9],12,96,E);for(let tt of[N-5,O-9])c([at-1,tt,M-.5,tt+14],.3,98,x);let pt=(tt,ot,Mt,dt)=>{tt.fillStyle="#7d62a8";for(let bt=0;bt<6;bt++)tt.save(),tt.translate(ot,Mt),tt.rotate(bt*Math.PI/3),tt.beginPath(),tt.ellipse(dt*.6,0,dt*.55,dt*.22,0,0,7),tt.fill(),tt.restore()},ct=tt=>nn(1024,640,(ot,Mt,dt)=>{let bt=0;for(let[Y,Bt,Nt]of tt){ot.fillStyle=Bt,ot.fillRect(bt*Mt,0,(Y-bt)*Mt+1,dt);let se=(Y-bt)*Mt;if(Nt)for(let Ot=0;Ot<Nt;Ot++){let Ee=bt*Mt+se*(.15+g()*.7),ne=dt*(Ot+.2+g()*.6)/Nt;ot.strokeStyle=Nt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",ot.lineWidth=2,ot.beginPath(),ot.moveTo(Ee,ne),ot.quadraticCurveTo(Ee+(g()-.5)*90,ne+60,bt*Mt+se*(.2+g()*.6),Math.min(dt,ne+130)),ot.stroke(),Nt>6?pt(ot,Ee,ne,20+g()*9):(ot.fillStyle="#d9c9ea",ot.beginPath(),ot.ellipse(Ee,ne,9,4,g()*3,0,7),ot.fill())}bt=Y}ot.globalAlpha=.025;for(let Y=0;Y<40;Y++)ot.fillStyle=g()<.5?"#000":"#fff",ot.beginPath(),ot.ellipse(g()*Mt,g()*dt,30+g()*130,6+g()*16,g()*3,0,7),ot.fill();ot.globalAlpha=1}),mt="#33285c",et="#a77fc0",I=a(ct([[.1,mt],[.32,et,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,mt]])),L=at-38,Z=j-3;for(let[tt,ot]of[[N-7,z-.5],[z+.5,O+7]]){let Mt=L-Z,dt=ot-tt,bt=new Ss(Mt,26,dt,6,7),Y=bt.attributes.position;for(let Bt=0;Bt<Y.count;Bt++){let Nt=Y.getX(Bt)/Mt,se=Y.getZ(Bt)/dt;bt.attributes.uv.setXY(Bt,.5-Nt,.5-se)}l(bt,I,(Z+L)/2,48,(tt+ot)/2)}let $=a(nn(128,128,tt=>{tt.fillStyle=et,tt.fillRect(0,0,128,128),tt.fillStyle=mt,tt.fillRect(0,78,128,50)}));for(let tt of[-1,1])f(46,74,16,$,at-22,58,z+tt*45,.35)}let b=(z,H,K,B)=>{let N=o(4864562),O=o(11545186,{roughness:.7,side:Re});u(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),z,H,K).castShadow=!1;let at=[z,H+2,K];for(let j=1;j<=7;j++){let pt=[z+Math.sin(j*.9)*3-j*.7,H+2+B*j/7,K+Math.cos(j*1.3)*3];if(h(at,pt,.3,N),at=pt,j>2)for(let ct=0;ct<5;ct++){let mt=ct*1.257+j;l(new qe(2,10,6).scale(1,.35,.7),O,pt[0]+Math.cos(mt)*2,pt[1],pt[2]+Math.sin(mt)*2).rotation.set(.4,-mt,.3)}}};for(let[z,H]of Nn.stands){let{w:K,d:B,h:N}=Nn.stand,O=M-1-B,at=z-K/2,j=z+K/2;c([O+1.6,at,M-1,j],2,N-2,x),c([O-.5,at-.5,M-1,j+.5],N-2,N,x),c([O,at+.4,O+1.6,j-.4],N/2+.3,N-2.4,E),c([O,at+.4,O+1.6,j-.4],2.4,N/2-.3,x);for(let et of[N*.73,N*.28])h([O-1.6,et,z-8],[O-1.6,et,z+8],.6,y);let pt=M-17,ct=z-H*3;u(5,5.5,1.5,x,pt,N,ct),u(.7,.7,7,y,pt,N+1.5,ct),u(8,5.5,13,o(15327437,{roughness:.9}),pt,N+8,ct),b(M-9,N,z+H*15,34);let mt=c([M-32,z+H*8-6,M-30.6,z+H*8+6],N,N+17,H>0?o(15129796):o(3811874));if(mt.rotation.z=-.15,H<0){let et=M-27,rt=z+14;u(3.6,3.6,.6,w,et,N,rt),l(new ln(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),et,N+1,rt),l(new qe(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),et,N+4.9,rt)}}{let{y0:z,y1:H,d:K,h:B}=Nn.chest,N=S+1.5,O=N+K,at=H-z,j=at*.33;c([N,z,O-1.8,H],2,B-2,x),c([N,z-.6,O+.6,H+.6],B-2,B,x);for(let[C,I]of[[z,z+j],[H-j,H]]){c([O-1.8,C+.3,O,I-.3],2.4,B-2.4,x);let L=(C+I)/2;h([O+1.8,B-13,L-9],[O+1.8,B-13,L+9],.7,y)}let pt=(B-4.8)/4;for(let C=0;C<4;C++){c([O-1.8,z+j+.3,O,H-j-.3],2.4+C*pt+.3,2.4+(C+1)*pt-.3,E);let I=2.4+(C+.72)*pt,L=(z+H)/2;h([O+1.8,I,L-10],[O+1.8,I,L+10],.7,y)}let ct=(z+H)/2,mt=N+14,{w:et,h:rt}=Nn.tv;c([mt-2,ct-et/2,mt+1.6,ct+et/2],B+7,B+7+rt,w),c([mt+1.6,ct-et/2+1,mt+1.8,ct+et/2-1],B+8.5,B+6+rt,o(723984,{roughness:.12}));for(let C of[-1,1])h([mt,B+7,ct+C*12],[mt+15,B+.8,ct+C*30],.8,y),h([mt,B+7,ct+C*12],[mt-9,B+.8,ct+C*26],.8,y);c([O-25,ct-24,O-2,ct+24],B,B+.4,o(2828846,{roughness:1})),d(O-11,B+.4,ct)}{let z=nn(256,512,(H,K,B)=>{H.fillStyle="#6d4660",H.fillRect(0,0,K,B);for(let N=0;N<9e3;N++)H.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][N%3],H.fillRect(g()*K,g()*B,2,3)});c(Nn.rug,.4,2.2,a(z,{roughness:1}),.8)}{let{rod:[z,H],z:K,panels:B}=Nn.curtains,N=r(1,_),O=_+11,at=o(15328993,{roughness:1,side:Re});h([z,K,O],[H,K,O],1.2,y,N);for(let j of[z,H])l(new qe(2.2,16,12),y,j,K,O,N);for(let[j,pt]of B){let ct=Math.round((pt-j)/11),mt=new tn(pt-j,K+2,ct*10,1),et=mt.attributes.position;for(let rt=0;rt<et.count;rt++)et.setZ(rt,Math.sin((et.getX(rt)/(pt-j)+.5)*ct*Math.PI*2)*(et.getY(rt)>0?3.6:4.8));mt.computeVertexNormals(),l(mt,at,(j+pt)/2,(K+4)/2+1,O,N)}}{let{x:z,z:H,w:K,h:B}=Nn.picture,N=a(nn(128,176,O=>{O.fillStyle="#e6dcd0",O.fillRect(0,0,128,176),O.fillStyle="rgba(120,80,104,.8)";for(let[at,j,pt]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])O.beginPath(),O.ellipse(at,j,pt,pt*.55,.3,0,7),O.fill()}));c([z-K/2,A-2,z+K/2,A-.5],H-B/2,H+B/2,o(11041605,{roughness:.4})),l(new tn(K-3,B-3).rotateY(Math.PI),N,z,H,A-2.1).castShadow=!1;for(let[O,at]of Nn.switches)c([O,A-1.6,at,A-.4],101,109,x)}let{x:T,y:U,canopy:D,pendants:k}=Nn.chandelier,G=new Se({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),st=[l(new Ne(D,D,3,48),G,T,e-3,U),l(new ln(D,.7,8,64).rotateX(Math.PI/2),o(10984075),T,e-3,U)];for(let z of st)z.castShadow=!1,z.raycast=()=>{};let Q=(()=>{let z=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],H=7,K=(N,O)=>{let at=(O+N%2/2)/H*Math.PI*2;return new J(Math.cos(at)*z[N][1],z[N][0],Math.sin(at)*z[N][1])},B=[];for(let N=0;N<z.length;N++)for(let O=0;O<H;O++)B.push([K(N,O),K(N,O+1)]),N+1<z.length&&B.push([K(N,O),K(N+1,O)],[K(N,O),K(N+1,N%2?O+1:O-1)]);return B})(),X={},W=new Ln({colorWrite:!1,depthWrite:!1});for(let[z,H]of[["sypialnia_2",Nn.chandelier.power2],["sypialnia_1",Nn.chandelier.power1]]){let K=new Le;K.userData.tap=["lamp",z],i.add(K);let B=new Se({color:14203274,roughness:.4,emissive:0}),N=new Se({color:15921128,roughness:.4,emissive:0}),O=k[z];for(let[j,pt,ct]of O){let mt=T+j,et=U+pt,rt=e-ct;h([mt,e-4,et],[mt,rt+11,et],.25,o(13617858),K).castShadow=!1;let C=new hs(new Ne(.38,.38,1,5),B,Q.length),I=new mn;Q.forEach(([L,Z],$)=>{I.position.copy(L).add(Z).multiplyScalar(.5),I.scale.set(1,L.distanceTo(Z),1),I.quaternion.setFromUnitVectors(new J(0,1,0),Z.clone().sub(L).normalize()),I.updateMatrix(),C.setMatrixAt($,I.matrix)}),C.position.set(mt,rt,et),K.add(C),l(new qe(12,12,8),W,mt,rt,et,K).castShadow=!1,l(new qe(4.2,20,14),N,mt,rt,et,K).castShadow=!1}let at=j=>O.reduce((pt,ct)=>pt+ct[j],0)/O.length;X[z]={bulb:Un(i,T+at(0),e-at(2),U+at(1)),cage:B,glow:N,power:H,on:!1}}let q=Wc(()=>[...v(),s]);return{refreshShadows(){for(let z of Object.values(X))z.bulb.refresh()},setLamp(z,H,K,B=1){let N=X[z];N.on=H,N.bulb.set(H,K,N.power*(.3+.7*B)),N.glow.emissive.setRGB(...K.map(at=>at/255),ge),N.cage.emissive.copy(N.glow.emissive),N.glow.emissiveIntensity=H?1:0,N.cage.emissiveIntensity=H?.35:0;let O=Object.values(X).reduce((at,j)=>at+(j.on?j.power:0),0);q(O?n.eye("sypialnia",O*Nn.chandelier.adapt):1)}}}var bp=["sypialnia_2","sypialnia_1"];function bs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Ep(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][f]);let d=Ep(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function Ep(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?zn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Vn(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,p=u.count;f<p;f++)for(let d=0;d<e;d++){let v=u.getComponent(f,d);a.setComponent(f+h,d,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var i1=new Float64Array(1),Lb=new Int32Array(i1.buffer);function wp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:p,cushion:d,picture:v,blind:m,starBase:g,paintWalls:x,respond:E}=ui({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[y,w,S,_]=Be.room,M=l(15724011,{roughness:.5}),A=l(14924206,{roughness:.6}),b=l(1776672,{roughness:.55}),T=l(12172223,{roughness:.3,metalness:.4}),U=l(13608563,{roughness:.6});x(Be.walls);{let[et,rt,C,I]=Be.sofa,L=c(nn(64,128,(tt,ot,Mt)=>{for(let dt=0;dt<Mt;dt++){let bt=Math.abs(Math.sin(dt/Mt*Math.PI*4))**.6;tt.fillStyle=`rgb(${34+44*bt},${40+48*bt},${52+54*bt})`,tt.fillRect(0,dt,ot,1)}tt.globalAlpha=.1;for(let dt=0;dt<40;dt++)tt.fillStyle=o()<.5?"#000":"#cfd6e6",tt.fillRect(o()*ot,o()*Mt,12,5)}),{roughness:1});L.map.wrapS=L.map.wrapT=bn;let Z=tt=>{let{position:ot,uv:Mt}=tt.geometry.attributes;for(let dt=0;dt<ot.count;dt++)Mt.setXY(dt,ot.getZ(dt)/60,(ot.getX(dt)-ot.getY(dt))/13);return tt};Z(h([et+2,rt,C,I],2,42,L,4)),Z(h([et+2,rt+5,et+17,I-5],40,74,L,5));let $=(rt+I)/2;for(let tt of[-1,1])Z(d(50,82,20,L,et+27,63,$+tt*42,-1.2)),Z(u(new Bs(11,52,8,20).rotateZ(Math.PI/2),L,et+52,52,$+tt*((I-rt)/2-12)))}{let{rect:[et,rt,C,I],h:L}=Be.desk;h([et,rt,C,I],L-2.5,L,b,1);for(let Nt of[et+20,C-20])h([Nt-3.5,rt+2,Nt+3.5,I-2],.4,3.5,b),h([Nt-4,rt+25,Nt+4,rt+33],3,L-2,b);let Z=et+23,$=rt+28,tt=17,ot=[];f(tt+3,tt+4,1.5,M,Z,L,$),f(tt,tt-1,10,M,Z,L+1.5,$);for(let Nt=0;Nt<14;Nt++){let se=Nt/14*Math.PI*2,Ot=(Ee,ne)=>new J(Math.cos(se)*Ee,ne,Math.sin(se)*Ee);ot.push(new ni(new Fi([Ot(tt-1,11),Ot(tt-1,28),Ot(tt-1,44),Ot(tt*.8,53),Ot(tt*.4,58),Ot(1,60)]),14,.22,4))}for(let Nt=14;Nt<46;Nt+=4)ot.push(new ln(tt-1,.18,4,32).rotateX(Math.PI/2).translate(0,Nt,0));u(bs(ot.map(Nt=>Nt.toNonIndexed())),M,Z,L,$),f(4,5,3,M,Z,L+59,$),p([Z-tt+1,L+24,$],[Z+tt-1,L+24,$],.7,U);let Mt=C-38,dt=rt+22;f(7,7.5,1.5,M,Mt,L,dt),p([Mt,L+1,dt],[Mt,L+32,dt],1,M),h([Mt-20,dt-2.5,Mt+2,dt+2.5],L+31,L+33,M,.8);let bt=Nt=>l(Nt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Nt,se)=>h([C-25,rt+4,C-4,rt+32],L+se*9,L+se*9+8.4,bt(Nt),1));let Y=93,Bt=w-1;h([691,Bt-5,701,Bt+5],Y,Y+14,l(16053490,{transparent:!0,opacity:.8})),u(new Oo(8,7,4).rotateY(Math.PI/4),M,696,Y+17.5,Bt),f(.8,.8,8,U,724,Y,Bt);for(let Nt=0;Nt<4;Nt++)h([715+Nt*2,Bt-.8,733-Nt*2,Bt+.8],Y+7+Nt*6,Y+13+Nt*6,M);h([752,Bt-6,772,Bt+6],Y,Y+16,l(14258096)),[8367690,14205258,13194828,15328474].forEach((Nt,se)=>h([754+se*4,Bt-4,757+se*4,Bt+4],Y+1,Y+24-se*2,l(Nt)))}{let{x:et,y:rt}=Be.chair;g(et,rt,M,M),h([et-22,rt-22,et+22,rt+20],42,49,l(14258069,{roughness:.9}),3);let C=h([et-20,rt+20,et+20,rt+24],56,96,M,1.9);C.rotation.x=.12,h([et-3,rt+14,et+3,rt+24],42,60,M);for(let I of[-1,1])p([et+I*21,45,rt],[et+I*26,64,rt],1,M),h([et+I*26-2.5,rt-12,et+I*26+2.5,rt+10],64,66.5,M,1);u(new Ne(14,11,34,28,1,!0),l(2237223,{side:Re}),Be.desk.rect[2]-42,17.5,Be.desk.rect[1]+22)}let D=(et,rt,C)=>{p([et,rt,C],[et-3,rt,C],.8,A),u(new qe(2,14,10).scale(.6,1,1),M,et-3.4,rt,C)},k=([et,rt,C,I],L)=>{h([et-1.5,rt-1,C,I+1],L-2.5,L,A);for(let Z of[rt,I-4])for(let $ of[et,C-5])h([$,Z,$+5,Z+4],.3,L-2.5,M)},G=l(9276298),st=(et,rt,C,I,L)=>{h([et+.5,rt,et+1.5,C],I,L,G),h([et,rt+.4,et+1.4,C-.4],I+.4,L-.4,M)};{let et=Be.wardrobe.rect,rt=Be.wardrobe.h,[C,I,L,Z]=et,$=(I+Z)/2;k(et,rt),h([C+1.5,I+1,L,Z-1],9,rt-2.5,M),st(C+.3,I+4,$,35,rt-6),st(C+.3,$,Z-4,35,rt-6),st(C+.3,I+4,Z-4,12,32),h([C,I+4,C+1.5,Z-4],32,34,A);for(let tt of[-1,1])D(C,98,$+tt*6),D(C,22,$+tt*26)}{let et=Be.chest.rect,rt=Be.chest.h,[C,I,L,Z]=et,$=(I+Z)/2;k(et,rt),h([C+1.5,I+1,L,Z-1],9,rt-2.5,M);for(let[bt,Y]of[[I+4,$],[$,Z-4]])for(let[Bt,Nt]of[[31,55],[55,rt-4]])st(C+.3,bt,Y,Bt,Nt),D(C,(Bt+Nt)/2,(bt+Y)/2);st(C+.3,I+4,Z-4,11,28),h([C,I+4,C+1.5,Z-4],28,30,A);for(let bt of[-1,1])D(C,19,$+bt*28);let tt=104,ot=new Ue;ot.moveTo(-tt/2,0),ot.lineTo(tt/2,0),ot.lineTo(tt/2,62),ot.bezierCurveTo(tt/2-14,74,34,62,24,72),ot.bezierCurveTo(12,84,-12,84,-24,72),ot.bezierCurveTo(-34,62,-tt/2+14,74,-tt/2,62),u(new Ze(ot,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),M,L-3,rt,$).userData.keep=!0;let Mt=new Mi(1,48).scale(17,23,1).rotateY(-Math.PI/2);u(Mt,l(11450818,{roughness:.08,metalness:.35}),L-5,rt+40,$);let dt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let bt of[-1,1]){h([L-18,$+bt*(tt/2)-.8,L-4,$+bt*(tt/2)+.8],rt,rt+60,M);for(let Y of[16,34,50]){u(new Ne(13,13,1.4,20,1,!1,bt>0?Math.PI:-Math.PI/2,Math.PI/2),M,L-5,rt+Y,$+bt*(tt/2-1));for(let Bt=0;Bt<2;Bt++){let Nt=7+o()*5;f(1.5,1.6,Nt,l(dt[Math.floor(o()*6)],{roughness:.4}),L-8-Bt*3,rt+Y+.7,$+bt*(tt/2-4-Bt*3))}}}for(let[bt,Y]of[[-34,15255245],[4,2763310],[30,15044533]])h([L-28,$+bt-8,L-16,$+bt+8],rt,rt+7,l(Y),1)}{let et=Be.shelf.rect,rt=Be.shelf.h,[C,I,L,Z]=et;k(et,rt),h([L-1.5,I,L,Z],9,rt-2,M);for(let tt of[I,Z-1.8])h([C,tt,L,tt+1.8],6,rt-2,M);for(let tt of[30,62,84,106])h([C+1,I,L,Z],tt-2,tt,M);st(C+.3,I+4,Z-4,10,27);for(let tt of[-1,1])D(C,18,(I+Z)/2+tt*20);h([C+5,I+5,L-4,I+36],30,52,l(2068374),2),h([C+5,I+40,L-4,Z-5],30,52,l(9083445),2);for(let tt=0;tt<13;tt++){let ot=12+o()*7;h([L-22,I+6+tt*3.4,L-4,I+9+tt*3.4],62,62+ot,l([6000442,13589068,4157360,15058250,14253992][tt%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([tt,ot,Mt])=>h([L-28,I+Mt,L-6,I+Mt+15],tt,tt+12,l(ot),1.5));let $=new Le;$.position.set(C+20,rt,(I+Z)/2),$.rotation.y=-.3,a.add($),h([-1.5,-36,1.5,36],4,47,b,1,$),h([-7,-12,7,12],0,1,b,0,$),h([-1,-3,1,3],1,5,b,0,$),h([-1.8,-34.5,-1.5,34.5],6,45.5,l(723984,{roughness:.12}),0,$)}{let{rect:[et,rt,C,I],h:L}=Be.trolley;for(let Z of[et,C-2])for(let $ of[rt,I-2])h([Z,$,Z+2,$+2],.3,L,U);for(let Z of[10,38,66]){h([et+1,rt+1,C-1,I-1],Z,Z+1.5,M);for(let $ of[rt+1,I-2.4])h([et+1,$,C-1,$+1.4],Z,Z+10,M);for(let $ of[et+1,C-2.4])h([$,rt+1,$+1.4,I-1],Z,Z+10,M)}h([et+6,rt+5,C-6,I-6],11.5,26,l(14197705),1),h([et+6,rt+5,C-6,I-6],39.5,52,l(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([Z,$,tt])=>u(new qe(6,18,14),l(Z,{roughness:1}),et+$,74,rt+tt))}{let et=c(nn(256,420,(dt,bt,Y)=>{dt.fillStyle="#a2a4a6",dt.fillRect(0,0,bt,Y);for(let Bt=0;Bt<700;Bt++)dt.fillStyle=Bt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",dt.beginPath(),dt.ellipse(o()*bt,o()*Y,6+o()*14,3+o()*6,o()*3,0,7),dt.fill()}),{roughness:1});h(Be.rug,.4,3,et,1.2);let{x:rt,ys:C,a:I,h:L}=Be.tables,Z=I/2,$=c(nn(256,256,dt=>{dt.fillStyle="#d9c3a4",dt.fillRect(0,0,256,256),dt.strokeStyle="rgba(140,110,78,.4)",dt.lineWidth=1.6;for(let bt=5;bt<128;bt+=6)dt.beginPath(),dt.arc(128,128,bt,0,7),dt.stroke()}));C.forEach((dt,bt)=>{h([rt-Z,dt-Z,rt+Z,dt+Z],L-1.8,L,b),h([rt-Z,dt-Z,rt+Z,dt+Z],3,4.8,b);for(let Bt of[-1,1])h([rt-Z,dt+Bt*(Z-.9)-.9,rt+Z,dt+Bt*(Z-.9)+.9],3,L,b);let Y=bt?dt+Z:dt-Z;for(let Bt=0;Bt<9;Bt++)h([rt-Z+1+Bt*5,Y-.7,rt-Z+4+Bt*5,Y+.7],3.5,L-2,U);f(20,20,.7,$,rt,L,dt)});let tt=C[0]-2,ot=[10230847,13187688,11740238];f(3.4,2.8,15,l(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),rt,L+.7,tt).castShadow=!1;for(let dt=0;dt<7;dt++){let bt=dt?6:0,Y=dt*1.047,Bt=rt+Math.cos(Y)*bt,Nt=tt+Math.sin(Y)*bt,se=L+(dt?24:27);p([rt,L+3,tt],[Bt,se,Nt],.3,l(5143109)),u(new Hs(4,1),l(ot[dt%3],{roughness:.9,flatShading:!0}),Bt,se,Nt)}let Mt=c(nn(64,64,dt=>{dt.fillStyle="#f0ead9",dt.fillRect(0,0,64,64);for(let bt=0;bt<26;bt++){dt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][bt%3];let Y=bt*2.4,Bt=6+bt;dt.fillRect(29+Math.cos(Y)*Bt,29+Math.sin(Y)*Bt,6,6)}}));f(5.5,5.5,1.4,Mt,rt,L+.7,C[1])}{let et=c(nn(512,128,(ot,Mt,dt)=>{ot.fillStyle="#efe6e6",ot.fillRect(0,0,Mt,dt);for(let bt=0;bt<15;bt++){let Y=18+bt*34,Bt=26+bt%3*36;if(ot.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][bt%3],bt%3){ot.beginPath();for(let Nt=0;Nt<10;Nt++){let se=Nt*Math.PI/5,Ot=Nt%2?4:9;ot.lineTo(Y+Math.sin(se)*Ot,Bt-Math.cos(se)*Ot)}ot.fill()}else ot.beginPath(),ot.moveTo(Y,Bt-12),ot.quadraticCurveTo(Y+4,Bt+2,Y+15,Bt+10),ot.lineTo(Y-15,Bt+10),ot.quadraticCurveTo(Y-4,Bt+2,Y,Bt-12),ot.fill()}}));m(Be.blind,w,1,et,T);let{y:rt,z:C,r:I}=Be.clock,L=l(13214285,{roughness:.3,metalness:.5}),Z=c(nn(256,256,ot=>{for(let Mt=0;Mt<16;Mt++)ot.fillStyle=Mt%2?"#e3bcc0":"#f4efee",ot.fillRect(Mt*16,0,16,256);ot.fillStyle="#a8843a",ot.font="600 26px system-ui, sans-serif",ot.textAlign="center",ot.textBaseline="middle";for(let Mt=1;Mt<=12;Mt++)ot.fillText(Mt,128+Math.sin(Mt*Math.PI/6)*100,128-Math.cos(Mt*Math.PI/6)*100)}));u(new Mi(I-.6,48).rotateY(Math.PI/2),Z,y+2.4,C,rt).castShadow=!1,u(new Ne(I,I,1.8,48).rotateZ(Math.PI/2),L,y+1.4,C,rt),u(new ln(I,.9,10,56).rotateY(Math.PI/2),L,y+2.4,C,rt);for(let[ot,Mt]of[[4.35,8],[2.1,12.5]])p([y+3,C,rt],[y+3,C+Math.cos(ot)*Mt,rt-Math.sin(ot)*Mt],.35,L);let $=Be.poster,tt=c(nn(192,264,(ot,Mt,dt)=>{ot.fillStyle="#efe3df",ot.fillRect(0,0,Mt,dt),ot.fillStyle="#8d8763",ot.fillRect(16,18,Mt-32,dt-36),ot.fillStyle="#241f1c";for(let bt=0;bt<150;bt++)ot.beginPath(),ot.ellipse(22+o()*(Mt-44),24+o()*(dt-48),4+o()*4,3+o()*3,o()*3,0,7),ot.fill();ot.fillStyle="#e6b6cf",ot.font="700 27px system-ui, sans-serif",ot.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((bt,Y)=>ot.fillText(bt,Mt/2,68+Y*38))}));v("w",S,$.y,$.z,$.w,$.h,l(14857908,{roughness:.6}),tt,2.5);for(let[ot,Mt]of Be.switches)h([ot,_-1.6,Mt,_-.4],101,109,M)}let Q=new Le;Q.userData.tap=["lamp","panele_pn"],i.add(Q);let X=new Se({color:15329510,roughness:.5,emissive:0});for(let[et,rt]of Be.tiles.cells){let{x:C,z:I,a:L}=Be.tiles;h([C+et*L+.15,_-2.4,C+(et+1)*L-.15,_-.5],I+rt*L+.15,I+(rt+1)*L-.15,X,.4,Q).castShadow=!1}h([Be.tiles.x+1,_-2.4,Be.tiles.x+7,_-.5],Be.tiles.z-4,Be.tiles.z,M);let{x:W,y:q,r:z,top:H,bottom:K}=Be.lamp,B=new Le,N=l(15132650,{roughness:.5,side:Re,flatShading:!0}),O=l(11777209,{roughness:.5,side:Re,flatShading:!0});{i.add(B),B.userData.tap=["room","pokoj_pn"];let et=14,rt=4,C=(Z,$)=>{let tt=(Z+$%2/2)/et*Math.PI*2;return[Math.cos(tt)*z,K+(H-K)*$/rt,Math.sin(tt)*z]},I=[],L=[];for(let Z=0;Z<rt;Z++)for(let $=0;$<et;$++){let tt=Z%2;I.push(...C($,Z),...C($+tt,Z+1),...C($+1,Z)),L.push(...C($,Z+1),...C($+1,Z+1),...C($+1-tt,Z))}for(let[Z,$]of[[I,N],[L,O]]){let tt=new De;tt.setAttribute("position",new ce(Z,3)),tt.computeVertexNormals(),u(tt,$,W,0,q,B)}f(4,4,7,M,W,e-7.5,q,B).castShadow=!1,p([W,H-12,q],[W,e-5,q],.4,M,B).castShadow=!1}let at=new Se({color:16052974,roughness:.4,emissive:0}),j=K+13;u(new qe(4.5,20,14),at,W,j,q,B).castShadow=!1;let pt={bulb:Un(i,W,j,q),on:!1,rgb:[255,255,255],power:0},ct={bulb:Un(i,Be.tiles.x+28,Be.tiles.z+22,_-16),on:!1,rgb:[255,255,255],power:0},mt=(et,rt,C,I,L,Z)=>{Object.assign(et,{on:I,rgb:L,power:C*(.3+.7*Z)}),et.bulb.set(I,L,et.power),rt.emissive.setRGB(...L.map(tt=>tt/255),ge),rt.emissiveIntensity=I?.4+.6*Z:0;let $=[pt,ct].reduce((tt,ot)=>tt+(ot.on?ot.power:0),0);E($?n.eye("pokoj_pn",$*Be.lamp.adapt):1,Gi([pt,ct],.006),[s])};return{refreshShadows(){pt.bulb.refresh(),ct.bulb.refresh()},setCeiling(et,rt,C=1){mt(pt,at,Be.lamp.power,et,rt,C)},setTiles(et,rt,C=1){mt(ct,X,Be.tiles.power,et,rt,C)}}}function Tp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:a,mat:l,textured:c,add:u,box:h,cyl:f,rod:p,prism:d,picture:v,blind:m,pixelClock:g,starBase:x,paintWalls:E,respond:y}=ui({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[w,S,_,M]=Xe.room,A=l(15526630,{roughness:.5}),b=l(5592410,{roughness:.6}),T=l(3618362,{roughness:.6}),U=l(1579292,{roughness:.5}),D=l(11117723,{roughness:.35,metalness:.4}),k=l(13181995,{roughness:.8}),G=l(2377375,{roughness:.8});E(Xe.walls);let st={},Q=new Oi(new Uint8Array([214,212,207,255]),1,1);Q.colorSpace=ge,Q.needsUpdate=!0;let X=(C,I)=>(st[C]={material:c(Q,I)}).material,W=w+.8,q=W+Xe.depth;for(let[C,[I,L]]of Xe.shelves.entries()){let Z=Xe.corner.h,$=(I+L)/2;h([W,I,W+1.5,L],2,Z-2,T);for(let ot of[I,L-1.8])h([W,ot,q-1.5,ot+1.8],.3,Z-2,b);h([W,I-.4,q+.8,L+.4],Z-2.5,Z,b);let tt=[42,78,122,155];for(let ot of tt)h([W,I+1,q-2,L-1],ot-2,ot,b);h([q-2,I+.4,q,L-.4],2,40,A),h([q,$-15,q+2.4,$+15],30,36,T),tt.forEach((ot,Mt)=>{let dt=I+5;for(;dt<L-8;){let bt=C?2+o()*2:5+o()*7,Y=C?16+o()*8:5+o()*13;h([W+6,dt,W+(C?20:17+o()*9),dt+bt],ot,ot+Y,l((C?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),dt+=bt+(C?.3:2+o()*6),C&&o()<.07*(Mt+1)&&(dt+=9)}})}let z=(C,I,L,Z,$,tt,ot)=>{let Mt=(I+L)/2,dt=($-Z)/tt;for(let[bt,Y]of[[I,Mt],[Mt,L]])for(let Bt=0;Bt<tt;Bt++)h([bt+.3,ot,Y-.3,ot+1.8],Z+Bt*dt+.35,Z+(Bt+1)*dt-.35,A,0,C)},H=(C,I,L)=>{let Z=new Le;return Z.position.set(C,0,I),Z.rotation.y=L,a.add(Z),Z};{let{y0:C,y1:I,h:L}=Xe.chest,Z=(C+I)/2,$=(I-C)/2;h([W,C,q-2,I],.3,L-2.5,T),h([W,C,q+.8,I],L-2.5,L,b);let tt=H(q-2,Z,Math.PI/2);z(tt,-$,$,2,L-3,3,0);for(let dt of[-1,1])h([dt*4-3.4,1.8,dt*4+3.4,4],61,93,T,0,tt);let ot=W+14,Mt=Xe.tv;h([ot-2,Z-Mt.w/2,ot+1.6,Z+Mt.w/2],L+5,L+5+Mt.h,U,1),h([ot-9,Z-22,ot+11,Z+22],L,L+1.2,U),h([ot-1.5,Z-5,ot+1,Z+5],L+1,L+6,U),h([ot+1.6,Z-Mt.w/2+3,ot+1.8,Z+Mt.w/2-3],L+9,L+2+Mt.h,l(723984,{roughness:.1})),g(q-9,L,Z+2)}{let{x:C,y:I,d:L,h:Z}=Xe.corner,$=w+.8,tt=S+.8,ot=$+L,Mt=[[$,tt],[C,tt],[C,tt+L],[ot,I],[$,I]];d(Mt,.3,Z-2.5,T),d(Mt.map(([Ee,ne])=>[Ee+(Ee>$?.8:0),ne]),Z-2.5,Z,b);let dt=ot,bt=I,Y=C,Bt=tt+L,Nt=Math.hypot(Y-dt,Bt-bt),se=H((dt+Y)/2,(bt+Bt)/2,Math.atan2(bt-Bt,Y-dt));z(se,-Nt/2+.6,Nt/2-.6,2,Z-3,5,0);for(let Ee of[-1,1])h([Ee*4-3.4,1.8,Ee*4+3.4,4],62,93,T,0,se);let Ot=(Ee,ne,ue,V,R,_t)=>{let Pt=new tn(ne,R-V,24,1),Ct=Pt.attributes.position;for(let Ht=0;Ht<Ct.count;Ht++)Ct.setZ(Ht,_t(Ct.getX(Ht)+ue));Pt.computeVertexNormals();let Lt=u(Pt,X(Ee,{alphaTest:.5,roughness:.9}),ue,(V+R)/2,0,se);Lt.castShadow=!1,Lt.visible=!1,st[Ee].mesh=Lt};Ot("szalik",26,-Nt/2+21.5,104,194,()=>2.4),Ot("koszulka",68,20,90,194,Ee=>2.6+3*Math.max(0,Math.cos((Ee-18)/30*Math.PI/2)))}{let{rect:[C,I,L,Z],h:$}=Xe.desk;h([C,I,L,Z],$-2.5,$,U,1);for(let dt of[C+14,L-14])h([dt-3.5,I+2,dt+3.5,Z-2],.4,3.5,U),h([dt-4,I+22,dt+4,I+30],3,$-2,U);let tt=C+76;h([tt-31,I+14,tt+31,I+17],$+5,$+38,U,.8),h([tt-30,I+17,tt+30,I+17.3],$+6.5,$+37,l(789777,{roughness:.12})),h([tt-12,I+6,tt+12,I+24],$,$+1,T),h([tt-2.5,I+12,tt+2.5,I+15],$+1,$+12,T),h([C+7,I+13,C+42,I+38],$+3,$+5.4,l(2961204,{roughness:.4}),.8),h([C+9,I+15,C+40,I+36],$,$+3,U),h([tt-25,I+30,tt+18,I+44],$,$+2.4,l(2368810),.8);for(let dt=0;dt<4;dt++)for(let bt=0;bt<14;bt++)h([tt-24+bt*2.95,I+31+dt*3.1,tt-21.6+bt*2.95,I+33.5+dt*3.1],$+2.4,$+3,T);h([L-28,I+27,L-1,I+57],$,$+.4,k,0),h([L-27.2,I+27.8,L-1.8,I+56.2],$+.1,$+.6,l(2302246,{roughness:1})),u(new qe(1,16,10).scale(3,1.8,5),T,L-14,$+1.6,I+41);let ot=C+6,Mt=I+8;p([ot,$,Mt],[ot,$+52,Mt],1,U),p([ot,$+52,Mt],[ot+6,$+78,Mt+12],1,U),p([ot+6,$+78,Mt+12],[ot+20,$+74,Mt+34],1.4,U)}{let{x:C,y:I}=Xe.chair,L=l(1908001,{roughness:.4});x(C,I,U,T,32),h([C-26,I-26,C+26,I+22],42,52,L,4);for(let $ of[-1,1])h([C+$*31-3.5,I-14,C+$*31+3.5,I+12],64,67,U,1.2),p([C+$*26,47,I],[C+$*31,64,I],1.6,U);let Z=$=>new Ue([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([tt,ot])=>new Tt(tt*$,42+(ot-42)*$)));for(let[$,tt,ot,Mt]of[[1,5,A,1.5],[.955,8,L,0]]){let dt=u(new Ze(Z($),{depth:tt,bevelEnabled:!1}),ot,C,48,I+19+Mt);dt.rotation.x=.16}}{let{xs:C,z:I,w:L,h:Z}=Xe.posters;C.forEach(($,tt)=>v("s",S,$,I,L,Z,A,X(`plakat_${tt+1}`,{roughness:.6}),.2));for(let[$,tt]of Xe.switches)h([$,S+.4,tt,S+1.6],110,118,A)}{let[C,I,L,Z]=Xe.sofa,$=l(10397101,{roughness:1}),tt=7;for(let[Mt,dt]of[[I,I+tt],[Z-tt,Z]])h([C,Mt,L-8,dt],1,60,$,3);h([C+5,I+tt,L-4,Z-tt],3,43,$,3);let ot=(Z-I-2*tt)/3;for(let Mt=0;Mt<3;Mt++)for(let[dt,bt,Y]of[[43,60,0],[59,77,3]])h([L-24+Y,I+tt+Mt*ot,L-5,I+tt+(Mt+1)*ot],dt,bt,$,4);h([L-7,I+6,L-1,Z-3],3,78,$,2),h([C+3.5,I+tt+2,L-22,Z-tt-1],30,45,l(3816769,{roughness:1}),2.5)}{let{y:C,z:I,w:L,h:Z}=Xe.graffiti;v("w",_,C,I,L,Z,A,X("obraz",{roughness:.35}),.2)}{let C=c(nn(256,256,dt=>{dt.fillStyle="#1c1c1f",dt.fillRect(0,0,256,256);for(let bt=0;bt<3e3;bt++)dt.fillStyle=bt%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",dt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(Xe.rug.r,Xe.rug.r,2.6,C,Xe.rug.x,.4,Xe.rug.y);let{x:I,y:L,a:Z,h:$}=Xe.table,tt=Z/2,ot=1.1;h([I-tt,L-tt,I+tt,L+tt],$-2.5,$,l(2303533,{roughness:.35}));for(let dt of[-1,1]){for(let bt of[-1,1])h([I+dt*(tt-ot)-ot,L+bt*(tt-ot)-ot,I+dt*(tt-ot)+ot,L+bt*(tt-ot)+ot],3,$-2,U);h([I-tt,L+dt*(tt-ot)-ot,I+tt,L+dt*(tt-ot)+ot],3,5,U),h([I+dt*(tt-ot)-ot,L-tt,I+dt*(tt-ot)+ot,L+tt],3,5,U)}let Mt=c(nn(512,512,dt=>{dt.clearRect(0,0,512,512),dt.lineWidth=4;for(let bt=0;bt<150;bt++){let Y=o()*6.283,Bt=Y+.5+o()*1.3,Nt=60+o()*185,se=40+o()*205;dt.strokeStyle=bt%3?"#cbb8a6":"#efe8df",dt.beginPath(),dt.moveTo(256+Math.cos(Y)*Nt,256+Math.sin(Y)*Nt),dt.quadraticCurveTo(256+Math.cos((Y+Bt)/2)*235,256+Math.sin((Y+Bt)/2)*235,256+Math.cos(Bt)*se,256+Math.sin(Bt)*se),dt.stroke()}for(let bt of[40,120,190,246])dt.beginPath(),dt.arc(256,256,bt,0,7),dt.stroke()}),{alphaTest:.4,side:Re});u(new Mi(21,48).rotateX(-Math.PI/2),Mt,I,$+.5,L).castShadow=!1,u(new Ne(11.5,9.5,32,28,1,!0),l(2237223,{side:Re}),Xe.basket.x,16.4,Xe.basket.y),m(Xe.blind,M,-1,l(4880299,{roughness:1}),D)}let K=new Le;K.userData.tap=["lamp","pasek_pd"],i.add(K);let B=new Se({color:15132392,roughness:.6,emissive:0});{let{x:C,y:I}=Xe.strip,L=e-.4,Z=u(new He(1.6,L,2.6),B,C,L/2+.2,I,K);Z.rotation.y=Math.PI/4,Z.castShadow=!1}let N=Xe.lamp,O=new Le;O.userData.tap=["room","pokoj_pd"],i.add(O);let at=new Se({color:16052714,roughness:.4,emissive:0});{let C=l(10719352,{roughness:.4,metalness:.35}),I=[];I.push(f(8,8,3.5,C,N.x,e-4,N.y,O),p([N.x,N.z+34,N.y],[N.x,e-3,N.y],.5,D,O)),I.push(f(7.5,9,13,C,N.x,N.z+20,N.y,O));for(let Z=0;Z<4;Z++)I.push(u(new ln(8.6,.8,8,32).rotateX(Math.PI/2),C,N.x,N.z+22+Z*3,N.y,O));let L=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(Z=>new Tt(...Z));I.push(u(new ts(new zs(L).getPoints(36),40),new Se({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Re,depthWrite:!1}),N.x,N.z,N.y,O));for(let Z=0;Z<26;Z++){let $=()=>{let Mt=o()*6.283,dt=o()*2-1,bt=11*Math.sqrt(1-dt*dt);return[N.x+Math.cos(Mt)*bt,N.z+dt*11,N.y+Math.sin(Mt)*bt]},tt=$(),ot=$();I.push(p(tt,tt.map((Mt,dt)=>Mt+(ot[dt]-Mt)*.45),.13,D,O))}I.push(u(new qe(5,20,16),at,N.x,N.z,N.y,O));for(let Z of I)Z.castShadow=!1}let j={bulb:Un(i,N.x,N.z,N.y),on:!1,rgb:[255,255,255],power:0},pt={bulb:Un(i,Xe.strip.x-13,e/2,Xe.strip.y-13),on:!1,rgb:[255,255,255],power:0},ct=(C,I,L,Z,$,tt)=>{Object.assign(C,{on:Z,rgb:$,power:L*(.3+.7*tt)}),C.bulb.set(Z,$,C.power),I.emissive.setRGB(...$.map(ot=>ot/255),ge),I.emissiveIntensity=Z?.4+.6*tt:0,mt()},mt=()=>{let C=[j,pt].reduce((I,L)=>I+(L.on?L.power:0),0);y(C?n.eye("pokoj_pd",C*N.adapt):1,Gi([j,pt],.004),[s])},et=null,rt=C=>{et?.image.height!==C?.length&&(et?.dispose(),et=C&&new Oi(new Uint8Array(C.length*4),1,C.length),et&&(et.colorSpace=ge,et.magFilter=et.minFilter=pn),!B.emissiveMap!=!et&&(B.needsUpdate=!0),B.emissiveMap=et),B.color.set(C?2763308:15132392),C&&(C.forEach((I,L)=>et.image.data.set([...I,255],L*4)),et.needsUpdate=!0)};return{setPicture(C,I){let{material:L,mesh:Z}=st[C];L.map=L.emissiveMap=I,Z&&(Z.visible=!0)},refreshShadows(){j.bulb.refresh(),pt.bulb.refresh()},setCeiling(C,I,L=1){ct(j,at,N.power,C,I,L)},adapt:mt,setStrip(C,I,L=1){rt(null),ct(pt,B,Xe.strip.power,C,I,L)},setLeds(C){pt.on||ct(pt,B,Xe.strip.power,!0,[255,255,255],1),rt(C),B.emissive.set(16777215),B.emissiveIntensity=1;let I=[0,1,2].map(Z=>C.reduce(($,tt)=>$+tt[Z],0)/C.length),L=Math.max(...I);pt.rgb=L?I.map(Z=>Z*255/L):[0,0,0],pt.power=Xe.strip.power*Math.min(1,L/128),pt.bulb.tint(pt.rgb,pt.power),mt()}}}function Ap({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,tub:u,box:h,cyl:f,rod:p,paintWalls:d,respond:v}=ui({root:i,mat:t,wallHeight:e,room:"lazienka"}),[m,g,x,E]=yn.room,y=a(16118767,{roughness:.2}),w=a(15855596,{roughness:.3}),S=a(13027789,{roughness:.25,metalness:.3}),_=a(13672524,{roughness:.3,metalness:.25}),M=a(1842206,{roughness:.5}),A=a(13673062,{roughness:.6}),b=({base:z,joint:H,vein:K,waves:B})=>{let N=l(nn(1080,1620,(O,at,j)=>{let pt=at/2,ct=j/9;for(let mt=0;mt<2;mt++)for(let et=0;et<9;et++){let rt=mt*pt,C=et*ct;O.save(),O.beginPath(),O.rect(rt,C,pt,ct),O.clip(),O.fillStyle=z,O.fillRect(rt,C,pt,ct);for(let I=0;I<10;I++){O.save(),O.translate(rt+o()*pt,C+o()*ct),O.scale(pt*(.1+o()*.2),ct*(.2+o()*.4));let L=O.createRadialGradient(0,0,0,0,0,1),Z=o()<.5?"60,50,46":"255,250,244";L.addColorStop(0,`rgba(${Z},.05)`),L.addColorStop(1,`rgba(${Z},0)`),O.fillStyle=L,O.fillRect(-1,-1,2,2),O.restore()}for(let I=0;I<K.n;I++){let L=rt+o()*pt,Z=C+o()*ct;O.strokeStyle=I%5?K.color:K.warm,O.lineWidth=.8+o()*1.6,O.beginPath(),O.moveTo(L,Z);for(let $=0;$<7;$++)L+=8+o()*22,Z+=o()*44-20,O.lineTo(L,Z);O.stroke()}if(B)for(let I=0;I<8;I++){let L=rt+o()*pt,Z=C+ct*(.3+o()*.6);O.strokeStyle="rgba(120,112,106,.2)",O.lineWidth=4,O.beginPath(),O.moveTo(L-34,Z+34),O.lineTo(L,Z),O.lineTo(L+34,Z+34),O.stroke()}O.restore()}O.fillStyle=H;for(let mt=0;mt<=9;mt++)O.fillRect(0,mt*ct-1.5,at,3);for(let mt=0;mt<=2;mt++)O.fillRect(mt*pt-1.5,0,3,j)}),{roughness:.35,side:Re});return N.map.wrapS=N.map.wrapT=bn,N.userData={w:180,h:270},N},T={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},U=b(T),D=b({...T,waves:!0}),k=b({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(yn.walls.map(z=>({...z,tile:z.dark?k:z.n==="w"?D:U})));let G=a(9069895,{roughness:.25}),st=yn.band;for(let{n:z,at:H,span:[K,B],open:N}of yn.walls)for(let[O,at]of N&&!N[3]?[[K,N[0]-6],[N[1]+6,B]]:[[K,B]]){let j=z==="s"||z==="e"?[H+.3,H+.9]:[H-.9,H-.3];h(z==="s"||z==="n"?[O,j[0],at,j[1]]:[j[0],O,j[1],at],st,st+2,G).castShadow=!1}let Q=(z,H,K)=>{let B=h(z,H,K,U),{position:N,uv:O,normal:at}=B.geometry.attributes;for(let j=0;j<N.count;j++)O.setXY(j,((Math.abs(at.getX(j))>.5?N.getZ(j):N.getX(j))+30)/180,(Math.abs(at.getY(j))>.5?N.getZ(j)+14:N.getY(j)+(K-H)/2)/270);return B};{let{rect:[z,H,K,B],h:N}=yn.bath,O=[z,H,K,B];Q([z,B-3,x-.5,B-.8],.3,N-3.4),Q([K,H,x-.5,B-3],.3,N-2),u(O,6,N,17,6,9,y),f(3,3,.8,S,K-34,17,(H+B)/2);let at=c(new Ne(3.4,3.4,1,24).rotateZ(Math.PI/2),S,z+6.4,N-11,(H+B)/2);at.castShadow=!1;let{x:j,shower:pt,z:ct}=yn.mixer;h([j-14,g+3,j+14,g+8],ct-2.5,ct+2.5,_,.8);for(let et of[-1,1])h([j+et*9-3,g+.5,j+et*9+3,g+4],ct-3,ct+3,_);h([j-2,g+7,j+2,g+19],ct-4.6,ct-2.6,_),h([pt-2,g+.5,pt+2,g+5],ct+4,ct+9,_),p([pt,ct-2,g+6],[pt,ct+20,g+9],1.1,_),h([pt-3,g+7,pt+3,g+11],ct+18,ct+27,_,1);let mt=[[pt,ct-2,g+6],[pt-3,ct-26,g+14],[pt+2,N-34,g+26],[pt+15,N-33,g+28],[j-4,ct-28,g+13],[j-3,ct-3,g+6]];c(new ni(new Fi(mt.map(et=>new J(...et))),48,.7,8),_)}{let{rect:[z,H,K,B],bottom:N,top:O}=yn.vanity,at=(H+B)/2,j=l(nn(256,256,rt=>{rt.fillStyle="#8f8a84",rt.fillRect(0,0,256,256);for(let C=0;C<400;C++)rt.fillStyle=C%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",rt.beginPath(),rt.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),rt.fill()}),{roughness:.7});h([z+2,H,K,B],N,O-3,j),h([z-.5,H-.5,K,B+.5],O-3,O,j);let pt=(N+O-3)/2;for(let[rt,C]of[[N,pt-.4],[pt+.4,O-3.4]]){h([z,H+.3,z+2,B-.3],rt,C,w);let I=C-7;p([z-3,I,at-13],[z-3,I,at+13],.7,S);for(let L of[-12,12])h([z-3,at+L-1,z,at+L+1],I-.7,I+.7,S)}u([z+4,at-25,z+38,at+25],O,O+14,O+3,1.6,9,y),f(3,3,1,S,z+22,O+3,at),h([K-7,at-2.2,K-2.6,at+2.2],O,O+29,_,.4),h([K-20,at-2,K-3,at+2],O+21,O+23.4,_,.4),h([K-9,at-2,K-3,at+2],O+29.6,O+31,_,.4);let ct=B-9,mt=K-14;f(4,4,12,a(12163682,{roughness:.2,transparent:!0,opacity:.85}),mt,O,ct),f(1.4,2.2,3,_,mt,O+12,ct),p([mt,O+14,ct],[mt,O+19,ct],.6,_),p([mt,O+19,ct],[mt-6,O+19,ct],.6,_);let et=yn.mirror;h([x-3,et.y-et.w/2,x-.5,et.y+et.w/2],et.z-et.h/2,et.z+et.h/2,S),h([x-3.3,et.y-et.w/2+.4,x-3,et.y+et.w/2-.4],et.z-et.h/2+.4,et.z+et.h/2-.4,a(11977416,{roughness:.08}));for(let[rt,C]of yn.switches)h([x-1.6,rt,x-.4,C],101,109,w)}{let{rect:[z,H,K,B],h:N}=yn.cistern,{y:O,len:at,width:j,top:pt}=yn.toilet;Q([z,H,K,B],.3,N);for(let I of[H,B])h([K-.5,I-.5,K+.4,I+.5],.3,N,G);h([K-.5,H,K+.4,B],N-.6,N+.3,G),h([K,O-12,K+1,O+12],85,101,w,.4),h([K+1,O-8,K+1.4,O+4],91,95,y),h([K+1,O+4.6,K+1.4,O+8.6],91,95,y);let ct=at*.42,mt=I=>{let L=new Ue;return L.moveTo(0,-j*.46*I),L.lineTo(ct*I,-j/2*I),L.absellipse(ct*I,0,(at-ct)*I,j/2*I,-Math.PI/2,Math.PI/2),L.lineTo(0,j*.46*I),L.closePath(),L},et=(I,L,Z,$)=>c(new Ze(mt(I),{depth:Z-L,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),$,K+.6,Z,O);for(let I=0;I<10;I++){let L=I/9;et(.55+.43*Math.sin(L*Math.PI/2),9+L*27,12.2+L*27,y)}et(1,pt-3.4,pt-1.8,w),et(1.01,pt-1.4,pt+.6,w),f(5.5,5.5,7,a(11022922,{roughness:.3}),z+11,N+.3,O+4),f(5.8,5.8,1.2,_,z+11,N+7.3,O+4);let{x:rt,y:C}=yn.paper;p([rt,1,C],[rt,66,C],.5,_),c(new ln(8,.5,8,28).rotateX(Math.PI/2),_,rt,1.4,C),c(new ln(6.6,.4,8,28).rotateX(Math.PI/2),_,rt,32,C),f(5.4,5.4,10,w,rt,2,C),c(new Ne(5.4,5.4,10,28).rotateX(Math.PI/2),w,rt+4,56,C)}{let{rect:[z,H,K,B],h:N}=yn.rack;for(let C of[z,K-2.4])for(let I of[H,B-2.4])h([C,I,C+2.4,I+2.4],.3,N,A);for(let C of[14,46,N-2]){for(let I of[H+.4,B-2])h([z,I,K,I+1.6],C-2.6,C,A);for(let I=0;I<6;I++)h([z+1+I*5.2,H,z+4.4+I*5.2,B],C,C+1.4,A)}h([z+4,H+5,K-4,B-5],15.4,34,w,1);let O=(z+K)/2,at=(H+B)/2,j=[];f(6.5,5,11,M,O,N-.6,at);for(let C=0;C<70;C++){let I=o()*6.283,L=5+o()*17,Z=30+o()*26,$=(tt,ot)=>new J(Math.max(m+2-O,Math.cos(I)*L*tt),ot*Z,Math.sin(I)*L*tt);j.push(new ni(new Fi([$(.12,0),$(.3,.55),$(1,1-L/90)]),6,.32,4))}c(bs(j),a(5929541,{roughness:.9}),O,N+9,at);let[pt,ct,mt,et]=yn.rug,rt=a(1918807,{roughness:1});h(yn.rug,.4,1.8,rt,.5);for(let C=ct+2.6;C<et-1;C+=4.2)h([pt+1,C-1.7,mt-1,C+1.7],1,3,rt,.95)}{let{rect:[z,H,K,B],h:N,glass:O,column:at}=yn.shower;u([z,H,K,B],.3,N,2.4,4,3,y),f(5,5,.6,S,z+45,2.4,H+45);let j=a(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let et of[[K-2.4,H+2,K-1.8,B-2],[z+2,H+1.8,K-2,H+2.4]])h(et,N+1,O,j).castShadow=!1;for(let[et,rt]of[[K-2,B-2],[z+1.4,H+2],[K-2,H+2]])h([et-1.3,rt-1.3,et+1.3,rt+1.3],N,O,S);let pt=(z+K)/2,ct=(H+B)/2;h([pt-.5,H+1.5,pt+.5,H+2.7],N+1,O,S),h([K-2.7,ct-.5,K-1.5,ct+.5],N+1,O,S);for(let et of[0,1])h(et?[K-3,H+1,K-1,B]:[z,H+1,K-1,H+3],N,N+1.6,S);c(new qe(1.8,16,12),S,K-.6,105,H+14),c(new qe(1.8,16,12),S,K-14,105,H+.4);let mt=E-6;p([at,100,mt],[at,212,mt],1.1,S),h([at-14,mt-2.2,at+14,mt+2.2],98,102.4,S,1.6);for(let et of[-8,8])p([at+et,100,mt],[at+et,100,E-.5],1.6,S);c(new ni(new Fi([[at,211,mt],[at,219,mt-5],[at,220,mt-22],[at,217,mt-33],[at,207,mt-36]].map(et=>new J(...et))),24,1.1,10),S),f(12,12.5,1.4,S,at,205,mt-36),p([at,190,mt],[at,190,E-.5],1,S),p([at-2,124,mt-3],[at+3,130,mt-12],1.2,S),c(new Ne(5,4.4,2,24).rotateX(1),S,at+3,129,mt-14)}{let H=m-4,K=a(5583420,{roughness:.7}),B=a(5008198,{roughness:.8});f(5.5,4.6,10,M,H,163,366);for(let N=0;N<6;N++){let O=N*1.05,at=7+N%3*3;c(new qe(1,14,10).scale(6.5,.7,3.6),N%2?K:B,H+Math.cos(O)*4,177+at,366+Math.sin(O)*at).rotation.set(0,-O,.6),p([H,172,366],[H+Math.cos(O)*3,176+at,366+Math.sin(O)*(at-2)],.35,B)}f(5.2,5.2,11,w,H,163,342);for(let N=0;N<9;N++)c(new Hs(2.4,1),N%3?y:B,H+Math.cos(N*2.4)*3.6,163+12.5+N%2*1.5,342+Math.sin(N*2.4)*3.6);for(let N of[323,402]){f(3.8,3.4,6,w,H,163,N);for(let O=0;O<9;O++)p([H,168,N],[H+Math.cos(O*.7)*2.6,176+O%3*2,N+Math.sin(O*.7)*2.6],.5,O%3?a(9404334):B)}}let X=new Se({color:16118508,roughness:.4,emissive:0});for(let[z,H]of yn.pendants){let K=[],B=[[4,0],[11,-17],[7.5,-25]];for(let at=0;at<12;at++){let j=at/12*6.283,pt=([ct,mt])=>new J(Math.cos(j)*ct,mt,Math.sin(j)*ct);for(let ct=0;ct<2;ct++)K.push(new ni(new Qi(pt(B[ct]),pt(B[ct+1])),1,.35,5))}for(let[at,j]of[B[0],B[2]])K.push(new ln(at,.45,6,32).rotateX(Math.PI/2).translate(0,j,0));let N=216,O=[c(bs(K),_,z,N,H),f(3,3,9,_,z,N-8,H),p([z,N,H],[z,e-4,H],.5,M),f(6,6,3,M,z,e-4.5,H),c(new qe(4,20,16),X,z,N-14,H)];for(let at of O)at.castShadow=!1}let W=yn.lamp,q=Un(i,W.x,W.z,W.y);return{refreshShadows:q.refresh,setCeiling(z,H,K=1){let B=W.power*(.3+.7*K);q.set(z,H,B),X.emissive.setRGB(...H.map(N=>N/255),ge),X.emissiveIntensity=z?.4+.6*K:0,v(z?n.eye("lazienka",B*W.adapt):1,Gi([{on:z,rgb:H,power:B}],.005),[s])}}}function Rp({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:a,textured:l,add:c,box:u,cyl:h,rod:f,paintWalls:p,respond:d}=ui({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[v,,m,g]=kn.room,x=a(3421755,{roughness:.6}),E=a(14931656,{roughness:.85}),y=a(13870438,{roughness:.6}),w=a(1710620,{roughness:.6});p(kn.walls);{let{rect:[A,b,T,U],h:D,split:k}=kn.cabinet,{y1:G,h:st,panel:Q,rail:[X,W]}=kn.bench;u([A,b,T-2,U-3],.3,D-2,x);for(let z of[.3,k,D-2.2])u([A,b-.4,T+.4,U-2.4],z,z+2.2,y);u([T-2,b+.4,T,U-3],k+2.6,D-2.6,x),u([T-2,b+.4,T,U-3],2.8,k-.4,x),u([T,b+9,T+.4,U-11],16,k-19,a(11124939,{roughness:.08}));for(let[z,H]of[[st,80],[80,114],[114,146],[146,k],[k,D]])u([A+.5,U-3.4,T-.8,U],z+.2,H-.2,E,1.5);let q=(U+G)/2;u([A,U,T-2,G],.3,st-6,x),u([A,U,T,G+.4],st-6,st-4.4,y),u([A,U,T,G+.4],.3,1.8,y);for(let[z,H]of[[U,q],[q,G]]){u([T-2,z+.3,T,H-.3],2.2,st-6.4,x),u([A,z+.15,T+.4,H-.15],st-4.4,st,E,1.6);for(let[K,B]of[[st,86],[86,124],[124,X],[W,Q]])u([A,z+.15,A+4,H-.15],K+.2,B-.2,E,1.7)}u([A,U,A+3,G],X,W,y).userData.keep=!0;for(let z=0;z<6;z++){let H=U+9+z*(G-U-18)/5,K=A+3;u([K,H-.8,K+.6,H+.8],X+4,W-3,w),f([K,W-4,H],[K+4.5,W-1,H],.5,w),f([K,X+6,H],[K+3.5,X+7.5,H],.5,w),c(new qe(.9,10,8),w,K+4.5,W-1,H)}}{let{x:A,y:b}=kn.vase,T=[],U=[14865076,12160872];c(new ts([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(k=>new Tt(...k)),8),a(15855595,{roughness:.4,flatShading:!0,side:Re}),A,.3,b);let D=[[],[]];for(let k=0;k<11;k++){let G=k*2.4,st=5+k%4*2.6,Q=92-k%5*7,X=new J(Math.max(-11,Math.cos(G)*st),Q,Math.sin(G)*st),W=new J(0,28,0);T.push(new ni(new Qi(W,X),1,.3,5));for(let q=0;q<26;q++){let z=.52+.5*q/26,H=W.clone().lerp(X,z),K=q*2.4,B=4.6*Math.sin(Math.PI*Math.min(1,(z-.46)/.62))+.8;D[k%3?0:1].push(new ni(new Qi(H,H.clone().add(new J(Math.cos(K)*B,7,Math.sin(K)*B))),1,.55,4))}}c(bs(T),a(13085548),A,0,b),D.forEach((k,G)=>c(bs(k),a(U[G],{roughness:1}),A,0,b))}{let A=l(nn(512,280,(G,st,Q)=>{G.fillStyle="#b9a67a",G.fillRect(0,0,st,Q),G.strokeStyle="#ddd2ba",G.lineCap="round";for(let X=0;X<26;X++){G.save(),G.translate(X%7*82+Math.floor(X/7)%2*40,Math.floor(X/7)*82+30),G.rotate(o()*6.283),G.lineWidth=4,G.beginPath(),G.moveTo(-46,0),G.quadraticCurveTo(0,-8,46,0),G.stroke(),G.lineWidth=6;for(let W=-4;W<5;W++)for(let q of[-1,1]){let z=26-Math.abs(W)*3.4;G.beginPath(),G.moveTo(W*10,-3),G.lineTo(W*10+12,q*z-3),G.stroke()}G.restore()}}),{roughness:1}),b=([G,st,Q,X],W,q)=>{let z=c(new tn(Q-G,X-st).rotateX(-Math.PI/2),q,(G+Q)/2,W,(st+X)/2);z.castShadow=!1};u(kn.mats.leaves,.4,1.2,a(12166778,{roughness:1})),b(kn.mats.leaves,1.3,A),u(kn.mats.entrance,.4,1.2,a(2105636,{roughness:1}));let[T,U,D,k]=kn.mats.entrance;u([T+3,U+3,D-3,k-3],1,1.6,a(2895153,{roughness:1}))}for(let[A,[b,T]]of kn.charms.entries())f([b,T+6,g-1.4],[b,T+22,g-1.4],.3,a(A?3108755:12169892)),c(new Ne(6,6,1.4,A?9:28).rotateX(Math.PI/2),A?a(4166589,{roughness:.3}):a(14011318,{roughness:.3}),b,T,g-1.4),c(new Ne(3.6,3.6,.6,28).rotateX(Math.PI/2),A?a(10474214,{roughness:.3}):a(10850146),b,T,g-2.3);u([kn.switches[0],g-1.6,kn.switches[1],g-.4],101,109,w),u([675,g-1.6,683,g-.4],26,34,w);{let{y0:A,y1:b,z:T}=kn.keys;u([m-1.6,A,m-.4,b],T,T+3,w);for(let U=A+3;U<b;U+=5)f([m-1.4,T,U],[m-3.4,T-2,U],.4,w)}let S=kn.plafon,_=new Se({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});h(S.r,S.r-2,6,_,S.x,e-7,S.y).castShadow=!1,c(new ln(S.r,.9,10,64).rotateX(Math.PI/2),a(16052974,{roughness:.4}),S.x,e-1,S.y).castShadow=!1;let M=Un(i,S.x,e-12,S.y);return{refreshShadows:M.refresh,setCeiling(A,b,T=1){let U=S.power*(.3+.7*T);M.set(A,b,U),_.emissive.setRGB(...b.map(D=>D/255),ge),_.emissiveIntensity=A?.5+.5*T:0,_.opacity=A?.75:.4,d(A?n.eye("wiatrolap",U*S.adapt):1,Gi([{on:A,rgb:b,power:U}],.005),[s])}}}function Cp({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:a,cyl:l,rod:c,paintWalls:u,respond:h}=ui({root:i,mat:t,wallHeight:e,room:"garderoba"}),f=r(15328993,{roughness:.85}),p=r(4396863,{roughness:.12,metalness:.15}),d=r(12172480,{roughness:.3,metalness:.4}),v=r(13617859,{roughness:.8});u(da.walls);{let{rect:[E,y,w,S],h:_}=da.facing,M=(y+S)/2;a([E,y,w-6,S],.3,7,v),a([E,y,w-2,S],7,_,f),a([w-1.8,y+.2,w,M-.2],7.4,_-.2,f),a([w-1.8,M+.2,w-.4,S-.2],7.4,_-.2,d),a([w-.4,M+.5,w,S-.5],7.8,_-.6,r(11124939,{roughness:.08})),a([w+1.6,M-5,w+2.8,M-3.6],78,146,d);for(let A of[82,142])c([w,A,M-4.3],[w+2,A,M-4.3],.5,d)}{let{rect:[E,y,w,S],h:_}=da.left,M=(E+w)/2;a([E,y+6,w,S],.3,7,v),a([E,y+2,w,S],7,_,f);for(let[A,b]of[[E,E+1.8],[w-1.8,w]])a([A,y,b,y+2],7,_,f);for(let[A,b]of[[E+2,M-.2],[M+.2,w-2]])a([A,y+.2,b,y+2],7.4,_-.2,p)}let m=da.lamp,g=new Se({color:16184302,roughness:.4,emissive:0,side:Re});l(5,5,3,f,m.x,e-4,m.y).castShadow=!1,c([m.x,m.z+24,m.y],[m.x,e-4,m.y],.3,d).castShadow=!1,o(new ts([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(E=>new Tt(...E)),40),g,m.x,m.z,m.y).castShadow=!1;let x=Un(i,m.x,m.z+2,m.y);return{refreshShadows:x.refresh,setCeiling(E,y,w=1){let S=m.power*(.3+.7*w);x.set(E,y,S),g.emissive.setRGB(...y.map(_=>_/255),ge),g.emissiveIntensity=E?.5+.5*w:0,h(E?s.eye("garderoba",S*m.adapt):1,Gi([{on:E,rgb:y,power:S}],.005),[n])}}}var Es=i=>i*Math.PI/180,Xc=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Ip(i,t,e=0){let n=Es(i-e),s=Es(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var s1={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},r1=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function Lp(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:s1[i.state]??1,wet:r1.includes(i.state)}}function Dp(i,{clouds:t=0,wet:e=!1}={}){let n=Xc(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Xc(-.6,7,i)*(1-Xc(.3,.95,t)),warm:1-Xc(1,22,i),clouds:t}}var On=8,ws=16,fn=Math.ceil((_e.w+2*ws)/On),Ti=Math.ceil((_e.d+2*ws)/On),o1=380,Nu=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,a1=Zs.map(i=>$s.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??Ms.id),l1=0,Np=1,qc=2,Up=3,Op=4,c1=(()=>{let i=new Uint8Array(fn*Ti),t=new Uint8Array(fn*Ti),e=new Uint8Array(fn*Ti);for(let n=0;n<Ti;n++)for(let s=0;s<fn;s++){let r=(s+.5)*On-ws,o=(n+.5)*On-ws,a=s+fn*n,l=(h,f)=>h<0||f<0||h>_e.w||f>_e.d||h>cn.x0&&h<cn.x1&&f>cn.y;if(l(r,o)){i[a]=qc;continue}e[a]=[[-16,0],[16,0],[0,-16],[0,16]].some(([h,f])=>l(r+h,o+f))?1:0;let c=Zs.findIndex(h=>Nu(h,r,o)),u=ci.findIndex(h=>Nu(h.rect,r,o));c>=0?(i[a]=Op,t[a]=c):u>=0?(i[a]=Up,t[a]=u):i[a]=Hc.some(h=>Nu(h,r,o))?l1:Np}return{kind:i,ref:t,skin:e}})(),Pp=null;function Fp(i={},t={}){let{kind:e,ref:n,skin:s}=c1,r=fn*Ti,o=Pp??new Float32Array(r),a=new Float32Array(r),l=new Float32Array(r),c=(On/o1)**2;for(let d=0;d<r;d++)if(e[d]===Np)a[d]=1;else if(e[d]===Up){let v=ci[n[d]];a[d]=1,l[d]=.5*(1-(i[v.id]??0))*(v.z1-v.z0)/230}else if(e[d]===Op){let v=a1[n[d]],m=t[v]??0;a[d]=m,v==="wejsciowe"&&(l[d]=.5*m)}let u=[];for(let d=0;d<r;d++)a[d]>0&&u.push(d);for(let d=0;d<500;d++){let v=0;for(let m of u){let g=a[m],x=Math.min(g,a[m-1]),E=Math.min(g,a[m+1]),y=Math.min(g,a[m-fn]),w=Math.min(g,a[m+fn]),S=l[m]+x*o[m-1]+E*o[m+1]+y*o[m-fn]+w*o[m+fn],_=l[m]+c+x+E+y+w,M=1.965*(S/_-o[m]);o[m]+=M,M>v?v=M:-M>v&&(v=-M)}if(v<2e-5)break}for(let d=0;d<r;d++)a[d]||(o[d]=0);Pp=o;let h=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===qc||s[d])&&(f[d]=1),a[d]>0&&(h[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===qc&&(h[d]=1);for(let d=0;d<4;d++){let v=[];for(let m=1;m<Ti-1;m++)for(let g=1;g<fn-1;g++){let x=g+fn*m;if(p[x]||e[x]===qc)continue;let E=[x-1,x+1,x-fn,x+fn].filter(y=>p[y]);E.length&&v.push([x,E.reduce((y,w)=>y+h[w],0)/E.length])}for(let[m,g]of v)h[m]=g,p[m]=1}return{level:h,open:f}}function Bp({level:i},[t,e,n,s]){let r=0,o=0;for(let a=e+On;a<s-On;a+=On)for(let l=t+On;l<n-On;l+=On)r+=i[Math.floor((l+ws)/On)+fn*Math.floor((a+ws)/On)],o++;return r/o}function zp(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=Es(357.52911+35999.05029*s),a=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),l=Es(r+a-.00569),c=Es(23.439291-.0130042*s),u=Math.asin(Math.sin(c)*Math.sin(l)),h=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l)),f=Es((280.46061837+360.98564736629*n+e)%360)-h,p=Es(t),d=Math.asin(Math.sin(p)*Math.sin(u)+Math.cos(p)*Math.cos(u)*Math.cos(f))/Math.PI*180,v=Math.atan2(-Math.sin(f)*Math.cos(u),Math.sin(u)*Math.cos(p)-Math.cos(u)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(Es(d+10.3/(d+5.11)))/60:0;return{azimuth:(v+360)%360,elevation:d+m}}function kp(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(fn*Ti*4),n=new Oi(e,fn,Ti);n.magFilter=n.minFilter=pn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new oe},uDark:{value:new oe},uDayOut:{value:new oe}},r=f=>f.toFixed(1),o=new WeakSet,a=xe.lights_fragment_begin,l="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!a.includes(l)||!a.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let u=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(ws)}) / vec2(${r(fn*On)}, ${r(Ti*On)})).rg;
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
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",u)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&h(d)})},fill({level:f,open:p}){for(let d=0;d<fn*Ti;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function Hp(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=nn(2048,s*96,(p,d,v)=>{let m=v/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let x=0;x<90;x++){let E=n()*d,y=(g+n())*m,w=d*(.08+n()*.3),S=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(x%9?1.6:5),p.beginPath(),p.moveTo(E,y),p.bezierCurveTo(E+w*.3,y+S,E+w*.7,y-S,E+w,y),p.stroke()}p.restore()}});r.wrapS=bn;let o=t.apply(new Se({map:r,roughness:.75})),[a,l]=pa.x,c=(p,d,v,m,g,x,E=.4)=>{let y=m-p,w=g-d,S=x-v,_=new Ss(y,S,w,3,E),{position:M,uv:A}=_.attributes,b=Math.floor(n()*s),T=n(),U=y>w,D=Math.max(U?w:y,S);for(let k=0;k<M.count;k++){let G=U?M.getX(k):M.getZ(k),st=(Math.max(U?w:y,S)===S?M.getY(k):U?M.getZ(k):M.getX(k))/D+.5;A.setXY(k,G/330+T,(b+.04+st*.92)/s)}i(_,o).position.set((p+m)/2,(v+x)/2,(d+g)/2)};for(let[p,d,v,m,g]of pa.levels){let x=(d-p)/g;for(let y=0;y<g;y++){let w=y===g-1;c(a,p+y*x+.25,v-(w?3.4:2.4),l,p+(y+1)*x-.25+(w?1.2:0),v,w?1.6:.4)}c(a,d-2,m,l,d-.4,v-3);let E=Math.max(p,_e.d);for(let y of[a-.6,l-1])c(y,E,m,y+1.6,d-.4,v-2.6)}let u=cn.y,h=pa.levels[0][2],f=h+pa.skirting;for(let[p,d]of[[a,698],[798.5,l]])c(p,u,h,d,u+1.8,f);c(a,u+1.8,h,a+1.8,_e.d,f),c(l-1.8,u+1.8,h,l,_e.d,f)}function Gp(i,t){let e=[...i,...t],n=(d,v)=>[...new Set(e.flatMap(m=>[m[d],m[v]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),a=s.length-1,l=r.length-1,c=o.length-1,u=new Array(a*l*c).fill(null),h=(d,v,m)=>d<0||v<0||m<0||d>=a||v>=l||m>=c?null:u[d+a*(v+l*m)],f=(d,v)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),x=r.indexOf(d.y0),E=r.indexOf(d.y1),y=o.indexOf(d.z0),w=o.indexOf(d.z1);for(let S=y;S<w;S++)for(let _=x;_<E;_++)for(let M=m;M<g;M++)u[M+a*(_+l*S)]=v};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let v=0;v<l;v++)for(let m=0;m<a;m++){let g=h(m,v,d);if(g===null)continue;let[x,E,y,w,S,_]=[s[m],s[m+1],r[v],r[v+1],o[d],o[d+1]],M=(A,b)=>{h(m+A[0],v+A[1],d+A[2])===null&&p.push({tag:g,dir:A,pts:b})};M([1,0,0],[[E,y,S],[E,w,S],[E,w,_],[E,y,_]]),M([-1,0,0],[[x,w,S],[x,y,S],[x,y,_],[x,w,_]]),M([0,1,0],[[E,w,S],[x,w,S],[x,w,_],[E,w,_]]),M([0,-1,0],[[x,y,S],[E,y,S],[E,y,_],[x,y,_]]),M([0,0,1],[[x,y,_],[E,y,_],[E,w,_],[x,w,_]]),M([0,0,-1],[[x,w,S],[E,w,S],[E,y,S],[x,y,S]])}return p}var ga=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Uu(i){let t=[[0,0,1316,862],[0,862,383.5,_e.d],[383.5,862,932.5,894],[932.5,862,1316,_e.d]],e=[...xp.map(([s,r,o,a,l])=>ga([s,r,o,a],kc,l,"deck")),...t.map(s=>ga(s,kc,0,"wall")),...Hc.map(s=>ga(s,0,i,"wall"))],n=[...Zs.map(s=>ga(s,0,Sn,null)),...ci.map(s=>ga(s.rect,s.z0,s.z1,null))];return Gp(e,n)}var{over:vn,soffit:fi}=Zn,An=_e.w,Mn=_e.d,jr=[...Js,...yp],Yc=jr.length,Vp=([i,t,e])=>new oe().setRGB(i/255,t/255,e/255,ge);function Wp(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:jr.map(n=>new J(n.x,fi,n.y))},uLampCol:{value:jr.map(()=>new oe(0,0,0))},uIcicles:{value:0}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Yc}]; uniform vec3 uLampCol[${Yc}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(cn.x0-1).toFixed(1)} && vPlan.x < ${(cn.x1+1).toFixed(1)} && vPlan.z > ${(cn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(An-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Mn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${fi.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Yc}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(60.0, 225.0, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Xp({wash:i,oak:t,wallHeight:e}){let n=new Le,s=(X,W,q=!0)=>{let z=new ke(X,W);return z.castShadow=z.receiveShadow=q,n.add(z),z},r=(X,W,q)=>{let z=document.createElement("canvas");z.width=X,z.height=W,q(z.getContext("2d"));let H=new En(z);return H.colorSpace=ge,H.wrapS=H.wrapT=bn,H.anisotropy=16,H},o=new Se({color:3488320,roughness:.6}),a=Math.max(Zn.fascia,e-25),l=Math.tan(un.degToRad(Zn.pitch)),c=vn+6,u=Mn/2+c,h=a-6*l+1,f=h+u*l,p=[-c,h,-c],d=[An+c,h,-c],v=[An+c,h,Mn+c],m=[-c,h,Mn+c],g=[-c+u,f,Mn/2],x=[An+c-u,f,Mn/2];{let X=r(512,512,ct=>{let mt=11,et=()=>(mt=mt*16807%2147483647)/2147483647;for(let rt=0;rt<4;rt++)for(let C=0;C<4;C++){let I=C*128,L=rt*128,Z=(et()-.5)*7,$=ct.createLinearGradient(I,0,I+128,0);for(let[ot,Mt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])$.addColorStop(ot,`rgb(${Mt+Z},${Mt+4+Z},${Mt+10+Z})`);ct.fillStyle=$,ct.fillRect(I,L,128,128);let tt=ct.createLinearGradient(0,L,0,L+128);tt.addColorStop(0,"rgba(0,0,0,.55)"),tt.addColorStop(.16,"rgba(0,0,0,.08)"),tt.addColorStop(.85,"rgba(255,255,255,.03)"),tt.addColorStop(1,"rgba(255,255,255,.14)"),ct.fillStyle=tt,ct.fillRect(I,L,128,128)}}),W=[],q=[],z=Math.cos(un.degToRad(Zn.pitch)),H=(ct,mt,et)=>{for(let rt=1;rt<ct.length-1;rt++)for(let C of[ct[0],ct[rt],ct[rt+1]])W.push(...C),q.push(mt(C)/120,et(C)/z/140)};H([m,v,x,g],ct=>ct[0],ct=>Mn+c-ct[2]),H([d,p,g,x],ct=>ct[0],ct=>ct[2]+c),H([p,m,g],ct=>ct[2],ct=>ct[0]+c),H([v,d,x],ct=>ct[2],ct=>An+c-ct[0]);let K=new De;K.setAttribute("position",new ce(W,3)),K.setAttribute("uv",new ce(q,2)),K.computeVertexNormals(),s(K,new Se({map:X,roughness:.6,side:Re,shadowSide:Re}));for(let[ct,mt]of[[g,x],[p,g],[m,g],[d,x],[v,x]]){let et=new J(...ct),rt=new J(...mt),C=et.distanceTo(rt),I=s(new Bs(8,C,4,12),o);I.position.copy(et).add(rt).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new J(0,1,0),rt.sub(et).normalize())}let[B,N,O,at]=Zn.chimney,j=Math.max(Zn.chimneyTop,f+15),pt=(ct,mt,et,rt)=>s(new He(O-B+ct,mt,at-N+ct),rt).position.set((B+O)/2,et,(N+at)/2);pt(0,200,j-106,o),pt(8,6,j-3,o)}let E=(X,W)=>{let q=new X;return q.moveTo(-W,-W),q.lineTo(An+W,-W),q.lineTo(An+W,Mn+W),q.lineTo(-W,Mn+W),q.closePath(),q};{let X=E(Ue,vn+2);X.holes.push(E(wn,vn-.5)),s(new Ze(X,{depth:a-fi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=a}{let X=r(500,512,H=>{for(let K=0;K<5;K++)H.drawImage(t,K*37,0,100,256,K*100,0,100,512),H.fillStyle="rgba(60,32,8,.75)",H.fillRect(K*100,0,5,512),H.fillStyle="rgba(255,225,170,.25)",H.fillRect(K*100+5,0,3,512)}),W=new Se({map:X,roughness:.6}),q=(H,K)=>{let B=new ai(new Ue(H.map(at=>new Tt(...at)))).rotateX(Math.PI/2),N=B.attributes.position,O=B.attributes.uv;for(let at=0;at<N.count;at++){let j=N.getX(at),pt=N.getZ(at);O.setXY(at,(K?pt:j)/50,(K?j:pt)/200)}s(B,W).position.y=fi};q([[-vn,-vn],[An+vn,-vn],[An,0],[0,0]],!0),q([[0,Mn],[cn.x0,Mn],[cn.x0,cn.y],[cn.x1,cn.y],[cn.x1,Mn],[An,Mn],[An+vn,Mn+vn],[-vn,Mn+vn]],!0),q([[-vn,-vn],[0,0],[0,Mn],[-vn,Mn+vn]],!1),q([[An,0],[An+vn,-vn],[An+vn,Mn+vn],[An,Mn]],!1),s(new tn(An-8,cn.y-8).rotateX(Math.PI/2),new Se({color:16052974,roughness:1}),!1).position.set(An/2,e-1.5,cn.y/2)}let y=new oe(10131600),w=new hs(new Ne(1,1,1,20),new Ln,Yc),S=new hs(new Ne(6,6,1,24),o,Js.length),_=new Fe;jr.forEach((X,W)=>{let q=W<Js.length?4.4:2.4;w.setMatrixAt(W,_.makeScale(q,1.6,q).setPosition(X.x,fi-.6,X.y)),w.setColorAt(W,y),W<Js.length&&S.setMatrixAt(W,_.makeTranslation(X.x,fi-.4,X.y))}),w.frustumCulled=S.frustumCulled=!1,n.add(w,S);let M=r(64,64,X=>{let W=X.createRadialGradient(32,32,0,32,32,32);W.addColorStop(0,"rgba(255,255,255,1)"),W.addColorStop(.18,"rgba(255,255,255,.75)"),W.addColorStop(.45,"rgba(255,255,255,.16)"),W.addColorStop(1,"rgba(255,255,255,0)"),X.fillStyle=W,X.fillRect(0,0,64,64)}),A=1/Math.tan(un.degToRad(12)),b=(X,W,q)=>{let z=new De().setAttribute("position",new ce(X.flat(),3));q&&z.setAttribute("color",new ce(new Float32Array(X.length*3),3));let H=new Lo(z,new zr({map:M,size:W*A,vertexColors:!!q,color:q?16777215:14281215,transparent:!0,depthWrite:!1,blending:Qo}));return H.renderOrder=5,H},T=b(jr.map(X=>[X.x,fi-3,X.y]),26,!0);n.add(T);let U=new Le,D=new Le;{let X=5,W=()=>(X=X*16807%2147483647)/2147483647,q=[],z=[],H=[];Gc.forEach((K,B)=>{let N=Gc[(B+1)%Gc.length];q.push(K.x,fi,K.y,N.x,fi,N.y,K.x,fi,K.y,K.x,fi-K.len,K.y);for(let O=5;O<=K.len;O+=5.5)(W()<.1?H:z).push([K.x+W()*2-1,fi-O,K.y+W()*2-1])}),U.add(new Io(new De().setAttribute("position",new ce(q,3)),new Br({color:12897492,transparent:!0,opacity:.55}))),D.add(b(z,7),b(H,17)),U.add(D),n.add(U)}let k=(X,W,q,z)=>{w.setColorAt(X,W?q.clone().lerp(new oe(1,1,1),.55):y),i.uniforms.uLampCol.value[X].copy(q).multiplyScalar(W?z:0);let H=W?q:new oe(0,0,0);T.geometry.attributes.color.setXYZ(X,H.r,H.g,H.b)},G=()=>{w.instanceColor.needsUpdate=!0,T.geometry.attributes.color.needsUpdate=!0},st={season:!1,sople:!1},Q=()=>{U.visible=st.season,D.visible=st.sople,i.uniforms.uIcicles.value=st.season&&st.sople?.18:0};return Q(),{group:n,set(X,W,q=[255,214,165],z=1){if(X==="sople"){st.sople=W,Q();return}jr.forEach((H,K)=>{let B=K<Js.length;(B?H.group!==X:X!=="led_front")||k(K,W,Vp(q),(B?190:260)*(.25+.75*z))}),G()},setLeds(X){X.forEach((W,q)=>k(Js.length+q,Math.max(...W)>6,Vp(W),260)),G()},setSeason(X){st.season=X,Q()}}}function Ou(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,a,l,c]}of wi){let u=Math.hypot(Math.max(o-i,0,i-l),Math.max(a-t,0,t-c));u<s&&(s=u,n=r)}return n}function Fu(i){let{rect:t}=wi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,a=wi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),l=o<0?t[n]:(s?_e.d:_e.w)-t[n];return Math.abs(Math.min(32,l,...a))});return{rect:t,walls:e}}var Ts=J;for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])xe[i]=xe[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function qp(i){let t=await new Xo().loadAsync(i);return t.colorSpace=ge,t.anisotropy=16,t}function Yp(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:a,interactive:l,onTap:c,onZoom:u,orientation:h}=t,f=new Nc({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=Gs,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new Fs,d=new Le;d.position.set(-_e.w/2,0,-_e.d/2);let v=new Le;v.add(d),a&&(v.scale.x=-1),p.add(v);let m=Wp(d),g={},x={eye:(F,ht)=>Math.min(1,1/((g[F]??1)+ht))},E=new Map,y=(F,ht={})=>{let xt=F+JSON.stringify(ht);return E.has(xt)||E.set(xt,new Se({color:F,roughness:.8,...ht})),E.get(xt)},w=(F,ht,xt=!0)=>{let it=new ke(F,ht);return it.castShadow=it.receiveShadow=xt,d.add(it),it};{let F=[],ht=[],xt=[],it=new oe;for(let{tag:ut,dir:Rt,pts:gt}of Uu(e)){let It=Math.max(...gt.map(Vt=>Vt[2]));ut==="deck"?it.set(Rt[2]>0?11117723:9209727):Rt[2]>0&&It===e?it.set(4014924):It===0&&Rt[2]>0?it.set(9402979):It<=0?it.set(10130570):it.set(15855336);let zt=[gt[0],gt[3],gt[2],gt[1]];for(let Vt of[0,1,2,0,2,3])F.push(zt[Vt][0],zt[Vt][2],zt[Vt][1]),ht.push(Rt[0],Rt[2],Rt[1]),xt.push(it.r,it.g,it.b)}let ft=new De;ft.setAttribute("position",new ce(F,3)),ft.setAttribute("normal",new ce(ht,3)),ft.setAttribute("color",new ce(xt,3)),w(ft,m.apply(new Se({vertexColors:!0,roughness:.9})))}let S=F=>{let ft=document.createElement("canvas");ft.width=2*525,ft.height=1750;let ut=ft.getContext("2d"),Rt=31,gt=()=>(Rt=Rt*16807%2147483647)/2147483647;for(let zt=0;zt<10;zt++)for(let Vt=0;Vt<2;Vt++){let Ft=Vt*525,$t=(9-zt)*175;ut.save(),ut.beginPath(),ut.rect(Ft,$t,525,175),ut.clip(),ut.fillStyle=F.base,ut.fillRect(Ft,$t,525,175);for(let ye=0;ye<16;ye++){ut.save(),ut.translate(Ft+gt()*525,$t+gt()*175),ut.scale(525*(.08+gt()*.2),175*(.15+gt()*.35));let Qt=ut.createRadialGradient(0,0,0,0,0,1),ee=gt()<.5?"120,114,108":"230,227,222";Qt.addColorStop(0,`rgba(${ee},.16)`),Qt.addColorStop(1,`rgba(${ee},0)`),ut.fillStyle=Qt,ut.fillRect(-1,-1,2,2),ut.restore()}if(F.waves==="all"||zt>=4&&zt<7)for(let ye=0;ye<9;ye++){let Qt=$t+(ye+.5)*175/9,ee=3+gt()*4,Te=gt()*6;for(let[Pe,Ke]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){ut.beginPath();for(let ve=0;ve<=525;ve+=15)ut.lineTo(Ft+ve,Qt+Pe+Math.sin(ve/60+Te)*ee+Math.sin(ve/23+Te*2)*1.5);ut.strokeStyle=Ke,ut.lineWidth=3,ut.stroke()}}ut.restore()}ut.fillStyle=F.joint;for(let zt=0;zt<=10;zt++)ut.fillRect(0,zt*175-2,2*525,4);for(let zt=0;zt<=2;zt++)ut.fillRect(zt*525-2,0,4,1750);let It=new En(ft);return It.colorSpace=ge,It.wrapS=It.wrapT=bn,It.anisotropy=8,It},_=F=>new Se({map:S(F),roughness:.45,side:Re}),M=_({base:"#dedbd6",joint:"#6f6962"}),A=_({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:F,n:ht,at:xt,span:[it,ft],joint:ut,door:Rt,z:[gt,It]=[0,e-.2],zJoint:zt=0},Vt)=>{let Ft=ht==="n"||ht==="s",$t=ht==="s"||ht==="e"?1:-1,ye=Rt?[[Rt[1],gt],[ft,gt],[ft,It],[it,It],[it,Sn],[Rt[1],Sn]]:[[it,gt],[ft,gt],[ft,It],[it,It]],Qt=new ai(new Ue(ye.map(([fe,Ve])=>new Tt(fe,Ve)))),{position:ee,uv:Te,normal:Pe}=Qt.attributes,Ke=xt+$t*.4;for(let fe=0;fe<ee.count;fe++){let Ve=ee.getX(fe),Oe=ee.getY(fe);Te.setXY(fe,(Ve-ut)/150,(Oe-zt)/250),Ft?(ee.setXYZ(fe,Ve,Oe,Ke),Pe.setXYZ(fe,0,0,$t)):(ee.setXYZ(fe,Ke,Oe,Ve),Pe.setXYZ(fe,$t,0,0))}let ve=w(Qt,Vt,!1);return ve.receiveShadow=!0,ve.userData.tap=["room",F],{m:ve,wall:[Ft?1:0,xt]}};for(let F of gp){let{m:ht,wall:xt}=b(F,M);ht.userData.wall=xt}let T=[M,A];{let{room:F,rect:[ht,xt,it,ft],h:ut}=fa,Rt=w(new He(it-ht,ut,ft-xt),y(10131089));Rt.position.set((ht+it)/2,ut/2,(xt+ft)/2),Rt.userData.tap=["room",F],b({room:F,n:"w",at:ht,span:[xt,ft],joint:ft-75,z:[0,ut],zJoint:ut},A),b({room:F,n:"s",at:ft,span:[ht,it],joint:ht,z:[0,ut],zJoint:ut},A);let gt=A.clone();gt.color.setScalar(.8);let It=new tn(it-ht,ft-xt).rotateX(-Math.PI/2).translate((ht+it)/2,ut+.1,(xt+ft)/2);for(let Ft=0,$t=It.attributes.position;Ft<$t.count;Ft++)It.attributes.uv.setXY(Ft,($t.getZ(Ft)-(ft-75))/150,($t.getX(Ft)-ht+3)/250);T.push(gt);let zt=w(It,gt,!1);zt.receiveShadow=!0,zt.userData.tap=["room",F],w(new He(1.2,1.2,ft-xt),new Se({color:14210252,roughness:.35,metalness:.3})).position.set(ht,ut,(xt+ft)/2)}let U=Mp({root:d,mat:y,wallHeight:e,ambient:x,surfaces:T}),D={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c3bbb0","#bdb5aa","#c9c1b6","#b8b0a5","#c1b9ae"],dark:"118,107,95",light:"226,220,211",grain:["#8b7f72","#e6e0d6"],knots:.55,joint:"#4a4139",jointPx:4}},k=240,G=F=>{let xt=2048/k,it=document.createElement("canvas");it.width=it.height=2048;let ft=it.getContext("2d"),ut=F.seed,Rt=()=>(ut=ut*16807%2147483647)/2147483647,gt=20*xt,It=120*xt,zt=F.tones,Vt=document.createElement("canvas");Vt.width=Math.ceil(gt),Vt.height=Math.ceil(It);let Ft=Vt.getContext("2d");for(let $t=0;$t<12;$t++)for(let ye=0;ye<2;ye++){Ft.globalAlpha=1,Ft.fillStyle=zt[Math.floor(Rt()*zt.length)],Ft.fillRect(0,0,gt,It);for(let ee=0;ee<9;ee++){let Te=Rt()*gt,Pe=Rt()*It,Ke=gt*(.08+Rt()*.2),ve=It*(.12+Rt()*.3);Ft.save(),Ft.translate(Te,Pe),Ft.scale(Ke,ve);let fe=Ft.createRadialGradient(0,0,0,0,0,1),Ve=Rt()<.62;fe.addColorStop(0,`rgba(${Ve?F.dark:F.light},.22)`),fe.addColorStop(1,`rgba(${Ve?F.dark:F.light},0)`),Ft.fillStyle=fe,Ft.fillRect(-1,-1,2,2),Ft.restore()}for(let ee=0;ee<170;ee++){let Te=Rt()*gt,Pe=Rt()*It,Ke=It*(.05+Rt()*.3),ve=Rt()*6-3;Ft.globalAlpha=.08+Rt()*.18,Ft.strokeStyle=F.grain[Rt()<.7?0:1],Ft.lineWidth=.6+Rt()*1.1,Ft.beginPath(),Ft.moveTo(Te,Pe),Ft.quadraticCurveTo(Te+ve,Pe+Ke/2,Te,Pe+Ke),Ft.stroke()}if(Rt()<F.knots){let ee=gt*(.25+Rt()*.5),Te=It*(.1+Rt()*.8);for(let Pe=4;Pe>0;Pe--)Ft.globalAlpha=.08,Ft.fillStyle="#5d524b",Ft.beginPath(),Ft.ellipse(ee,Te,Pe*2.2,Pe*5,0,0,7),Ft.fill()}let Qt=($t%2*40+ye*120)*xt;for(let ee of[Qt,Qt-2048])ft.drawImage(Vt,$t*gt,ee),ft.fillStyle=F.joint,ft.fillRect($t*gt,ee-F.jointPx/2,gt,F.jointPx)}ft.fillStyle=F.joint;for(let $t=0;$t<=12;$t++)ft.fillRect($t*gt-F.jointPx/2,0,F.jointPx,2048);return it},st={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},Q=(F,ht)=>{let ft=document.createElement("canvas");ft.width=ft.height=2048;let ut=ft.getContext("2d"),Rt=ht.seed,gt=()=>(Rt=Rt*16807%2147483647)/2147483647,It=(Vt,Ft,$t,ye,Qt,ee)=>{ut.save(),ut.translate(Vt,Ft),ut.scale($t,ye);let Te=ut.createRadialGradient(0,0,0,0,0,1);Te.addColorStop(0,`rgba(${Qt},${ee})`),Te.addColorStop(1,`rgba(${Qt},0)`),ut.fillStyle=Te,ut.fillRect(-1,-1,2,2),ut.restore()},zt=(Vt,Ft,$t,ye,Qt)=>{let ee=$t,Te=[],Pe=[],Ke=Math.ceil(ye/9);for(let ve=0;ve<=Ke;ve++){let fe=Math.sin(Math.PI*ve/Ke),Ve=Qt*fe*(.35+gt()*.65)+.6;$t+=(gt()-.5)*.7+(ee-$t)*.25,Vt+=Math.cos($t)*9,Ft+=Math.sin($t)*9;let Oe=-Math.sin($t),je=Math.cos($t);Te.push([Vt+Oe*Ve,Ft+je*Ve]),Pe.unshift([Vt-Oe*Ve*.6,Ft-je*Ve*.6])}ut.beginPath(),[...Te,...Pe].forEach(([ve,fe],Ve)=>Ve?ut.lineTo(ve,fe):ut.moveTo(ve,fe)),ut.closePath(),ut.fillStyle="rgba(168,154,142,.55)",ut.fill(),ut.beginPath(),Te.forEach(([ve,fe],Ve)=>Ve?ut.lineTo(ve,fe):ut.moveTo(ve,fe)),ut.strokeStyle="rgba(128,108,94,.6)",ut.lineWidth=1.8,ut.stroke()};for(let Vt=0;Vt<4;Vt++)for(let Ft=0;Ft<4;Ft++){let $t=Vt*512,ye=Ft*512;if(ut.save(),ut.beginPath(),ut.rect($t,ye,512,512),ut.clip(),ut.fillStyle=ht.base[Math.floor(gt()*ht.base.length)],ut.fillRect($t,ye,512,512),F==="marmur"){let Qt=(gt()<.7?.95:2.2)+(gt()-.5)*.4;zt($t+gt()*512*.45,ye-10,Qt,512*(.8+gt()*.6),13),gt()<.75&&zt($t+gt()*512,ye+gt()*512*.4,Qt+.3,512*(.4+gt()*.5),7);for(let ee=0;ee<2;ee++)zt($t+gt()*512,ye+gt()*512,Qt-.8+gt(),512*(.2+gt()*.4),1.5)}else if(F==="beton"){for(let Qt=0;Qt<26;Qt++)It($t+gt()*512,ye+gt()*512,512*(.08+gt()*.25),512*(.06+gt()*.18),gt()<.5?"128,119,110":"214,208,199",.09);ut.fillStyle="rgba(96,88,80,.22)";for(let Qt=0;Qt<160;Qt++)ut.fillRect($t+gt()*512,ye+gt()*512,1.5,1.5)}ut.restore()}ut.fillStyle=ht.joint;for(let Vt=0;Vt<=4;Vt++)ut.fillRect(Vt*512-ht.jointPx/2,0,ht.jointPx,2048),ut.fillRect(0,Vt*512-ht.jointPx/2,2048,ht.jointPx);return ft},X=F=>{let ht=new En(D[F]?G(D[F]):Q(F,st[F]));return ht.colorSpace=ge,ht.wrapS=ht.wrapT=bn,ht.anisotropy=8,ht},W=Object.fromEntries([...Object.keys(D),...Object.keys(st)].map(F=>[F,X(F)])),q=new Map;for(let F of wi){let[ht,xt,it,ft]=F.rect,Rt=[F.poly||[[ht,xt],[it,xt],[it,ft],[ht,ft]],...(F.progi||[]).map(([ee,Te,Pe,Ke])=>[[ee,Te],[Pe,Te],[Pe,Ke],[ee,Ke]])],gt=new ai(Rt.map(ee=>new Ue(ee.map(([Te,Pe])=>new Tt(Te,-Pe))))).rotateX(-Math.PI/2),It=gt.attributes.uv,zt=gt.attributes.position,Vt=k,[Ft,$t]=st[F.floor]?.origin||[0,0];for(let ee=0;ee<It.count;ee++)It.setXY(ee,(zt.getX(ee)-Ft)/Vt,(zt.getZ(ee)-$t)/Vt);let ye=new Se({map:W[F.floor],roughness:.85}),Qt=w(gt,ye,!1);Qt.receiveShadow=!0,Qt.position.y=.3,Qt.userData.tap=["room",F.id],q.set(F.id,Qt),F.id==="wc"&&T.push(Qt.material),r&&d.add(j(o[F.id]||F.name,...F.label||[(ht+it)/2,(xt+ft)/2]))}let z=Sp({root:d,mat:y,wallHeight:e,ambient:x,floor:q.get("sypialnia").material}),H=wp({root:d,mat:y,wallHeight:e,ambient:x,floor:q.get("pokoj_pn").material}),K=Tp({root:d,mat:y,wallHeight:e,ambient:x,floor:q.get("pokoj_pd").material}),B=Ap({root:d,mat:y,wallHeight:e,ambient:x,floor:q.get("lazienka").material}),N=Rp({root:d,mat:y,wallHeight:e,ambient:x,floor:q.get("wiatrolap").material}),O=Cp({root:d,mat:y,wallHeight:e,ambient:x,floor:q.get("garderoba").material});Hp(w,m);let at=()=>{U.refreshShadows(),z.refreshShadows(),H.refreshShadows(),K.refreshShadows(),B.refreshShadows(),N.refreshShadows(),O.refreshShadows()};function j(F,ht,xt){let it=document.createElement("canvas"),ft=it.getContext("2d"),ut="600 40px system-ui, sans-serif";ft.font=ut,it.width=Math.ceil(ft.measureText(F).width)+36,it.height=60,ft.font=ut,ft.fillStyle="rgba(25,30,38,.72)",ft.beginPath(),ft.roundRect(0,0,it.width,60,30),ft.fill(),ft.fillStyle="#fff",ft.textAlign="center",ft.textBaseline="middle",ft.fillText(F,it.width/2,32);let Rt=new En(it);Rt.colorSpace=ge;let gt=new Po(new Or({map:Rt,depthTest:!1}));return gt.position.set(ht,e,xt),gt.scale.set(it.width*.42,it.height*.42,1),gt.renderOrder=10,gt}let pt=(F,ht)=>{let xt=document.createElement("canvas");xt.width=xt.height=256;let it=xt.getContext("2d");it.fillStyle=F,it.fillRect(0,0,256,256);let ft=7,ut=()=>(ft=ft*16807%2147483647)/2147483647;for(let Rt=0;Rt<90;Rt++){let gt=ut()*256,It=.6+ut()*2.2,zt=ut()*6-3;it.strokeStyle=ht[Rt%ht.length],it.lineWidth=It,it.globalAlpha=.25+ut()*.5,it.beginPath(),it.moveTo(gt,0),it.bezierCurveTo(gt+zt,80,gt-zt,170,gt,256),it.stroke()}return xt},ct=(F,ht)=>{let xt=new En(F);return xt.colorSpace=ge,xt.wrapS=xt.wrapT=bn,xt.repeat.set(...ht),new Se({map:xt,roughness:.6})},mt=pt("#b57d35",["#8a5418","#d29c4e","#70420f"]),et=pt("#f3f0ec",["#dfdad4","#fcfbf9","#cdc7c0"]),rt=m.apply(ct(mt,[1/90,1/90])),C=m.apply(ct(mt,[1,1])),I=ct(et,[1/100,1/100]),L=y(11842480,{metalness:.15,roughness:.4}),Z=(F,ht,xt,it,ft,ut,Rt,gt)=>{let It=new Ue;It.moveTo(ht,0),It.lineTo(ht,Sn),It.lineTo(xt,Sn),It.lineTo(xt,0),It.lineTo(ft,0),It.lineTo(ft,Sn-5),It.lineTo(it,Sn-5),It.lineTo(it,0),It.closePath();let zt=new Ze(It,{depth:Rt-ut,bevelEnabled:!1}),Vt=w(zt,gt);F?Vt.position.z=ut:(Vt.rotation.y=-Math.PI/2,Vt.position.x=Rt)},$=(F,ht,xt,it,ft,ut,Rt)=>{let gt=new Ue,It=5,zt=Sn+It;gt.moveTo(ht-It,0),gt.lineTo(ht-It,zt),gt.lineTo(xt+It,zt),gt.lineTo(xt+It,0),gt.lineTo(ft,0),gt.lineTo(ft,Sn-5),gt.lineTo(it,Sn-5),gt.lineTo(it,0),gt.closePath();let Vt=w(new Ze(gt,{depth:1.2,bevelEnabled:!1}),I),Ft=Rt>0?ut:ut-1.2;Vt.userData.wall=[F?1:0,ut],F?Vt.position.z=Ft:(Vt.rotation.y=-Math.PI/2,Vt.position.x=Ft+1.2)},tt=Sn-6,ot=.155,Mt=[[.179,.206],[.327,.353],[.472,.501],[.619,.649],[.766,.797]],dt=new Se({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),bt=F=>{let it=document.createElement("canvas");it.width=512,it.height=1280;let ft=it.getContext("2d"),ut=ot*512;for(let gt=0;gt<1280;gt+=160)ft.save(),ft.translate(0,gt+160),ft.rotate(-Math.PI/2),ft.drawImage(et,0,0,160,512),ft.restore();for(let gt of[0,512-ut])ft.drawImage(et,0,0,80,256,gt,0,ut,1280);let Rt=(gt,It=.45,zt=2)=>{ft.fillStyle=`rgba(70,64,58,${It})`,ft.fillRect(ut,gt,512-2*ut,zt)};return Rt(.061*1280),Rt(.916*1280),ft.fillStyle="rgba(60,55,50,.7)",ft.fillRect(ut-1,0,3,1280),ft.fillRect(512-ut-2,0,3,1280),Mt.slice(F).forEach(([gt,It])=>{ft.fillStyle="rgba(95,86,78,.10)",ft.fillRect(ut,gt*1280,512-2*ut,(It-gt)*1280),Rt(gt*1280,.65,3),Rt(It*1280,.65,3)}),it},Y=new Map,Bt=(F,ht)=>{let xt=new Le,it=new Ue,ft=ot*F;it.moveTo(0,0),it.lineTo(F,0),it.lineTo(F,tt),it.lineTo(0,tt),it.closePath();for(let[Rt,gt]of Mt.slice(0,ht)){let It=tt*(1-Rt),zt=tt*(1-gt),Vt=new wn;Vt.moveTo(ft,zt),Vt.lineTo(ft,It),Vt.lineTo(F-ft,It),Vt.lineTo(F-ft,zt),Vt.closePath(),it.holes.push(Vt);let Ft=new ke(new He(F-2*ft,It-zt,1.2),dt);Ft.position.set(F/2,(zt+It)/2,0),xt.add(Ft)}Y.has(ht)||Y.set(ht,bt(ht));let ut=new ke(new Ze(it,{depth:4,bevelEnabled:!1}).translate(0,0,-2),ct(Y.get(ht),[1/F,1/tt]));return ut.material.map.anisotropy=8,ut.castShadow=ut.receiveShadow=!0,xt.add(ut),xt},Nt=(F,ht,xt)=>(F.userData.tap=[ht,xt],F),se=new Map;for(let F of $s){let ht=F.closed[0]!==0,[xt,it]=F.hinge,ft=Zs.find(([ve,fe,Ve,Oe])=>xt>=ve&&xt<=Ve&&it>=fe&&it<=Oe),ut=ht?xt:it,Rt=ut+(ht?F.closed[0]:F.closed[1])*F.w,gt=ht?it:xt,It=-(ht?F.swing[1]:F.swing[0]),zt=ht?ft[3]-ft[1]:ft[2]-ft[0],Vt=F.exterior?12:zt,[Ft,$t]=[gt,gt+It*Vt].sort((ve,fe)=>ve-fe),[ye,Qt]=ht?[ft[0],ft[2]]:[ft[1],ft[3]];if(Z(ht,ye,Qt,Math.min(ut,Rt),Math.max(ut,Rt),Ft,$t,F.exterior?y(3093559):I),!F.exterior)for(let[ve,fe]of[[Ft,-1],[$t,1]])$(ht,ye,Qt,Math.min(ut,Rt),Math.max(ut,Rt),ve,fe);let ee=Nt(new Le,"door",F.id);ee.position.set(xt,0,it),ee.userData.wall=[ht?1:0,gt],d.add(ee);let Te=Math.atan2(-F.closed[1],F.closed[0]),Pe=-Math.sign(Math.sin(Te)*F.swing[0]+Math.cos(Te)*F.swing[1]),Ke=(ve,fe,Ve,Oe,je)=>{let an=new ke(ve,fe);an.position.set(Ve,Oe,je),an.castShadow=an.receiveShadow=!0,ee.add(an)};if(F.exterior){Ke(new He(F.w,tt,4),y(3685954),F.w/2,tt/2+.8,Pe*2);let ve=(Oe,je,an)=>Ke(new Ze(new Ue(Oe.map(ir=>new Tt(...ir))),{depth:je,bevelEnabled:!1}).translate(0,0,-je/2),an,0,0,Pe*2),fe=Oe=>30+22*((Oe-98)/68)**2,Ve=18;for(let[Oe,je]of[[30,58],[63,93],[99,129],[136,166]])for(let[an,ir,oo]of[[0,4.8,y(12894909,{roughness:.4})],[3.2,5.2,y(11123910,{roughness:.12})]])ve([[fe(Oe)+an,Oe+an],[fe(Oe)+Ve-an,Oe+an],[fe(je)+Ve-an,je-an],[fe(je)+an,je-an]],ir,oo)}else{let ve=Bt(F.w,F.glass);ve.position.set(0,.8,Pe*2),ee.add(ve)}for(let ve of[-1,1]){let fe=Pe*2+ve*2.4;Ke(new He(5,5,.8),L,F.w-6,105,fe),Ke(new He(5,5,.8),L,F.w-6,98,fe),Ke(new He(1.6,1.6,4),L,F.w-6,105,fe+ve*2),Ke(new He(13,1.6,1.4),L,F.w-11.7,105,fe+ve*4)}se.set(F.id,ve=>{let fe=un.degToRad(ve),Ve=F.closed[0]*Math.cos(fe)+F.swing[0]*Math.sin(fe),Oe=F.closed[1]*Math.cos(fe)+F.swing[1]*Math.sin(fe);ee.rotation.y=Math.atan2(-Oe,Ve)})}{let F=Ms,ht=Bt(F.y1-F.y0,F.glass),xt=(F.y1-F.y0)/2;ht.rotation.y=-Math.PI/2,d.add(ht);let it=w(new He(2,30,3),L),ft=w(new He(7.5,13,F.y1-F.y0+F.travel+6),I);ft.position.set(F.x+.2,Sn+6,(F.y0+F.y1-F.travel)/2),Nt(ht,"door",F.id),ht.userData.wall=it.userData.wall=ft.userData.wall=[0,F.x];let ut=[-1,1].map(Rt=>[Rt,w(new He(1.5,16,4),L)]);for(let[,Rt]of ut)Rt.userData.wall=[0,F.x];se.set(F.id,Rt=>{let gt=(F.y0+F.y1)/2-Rt*F.travel;ht.position.set(F.x+1.8,4,gt-xt);for(let[It,zt]of ut)zt.position.set(F.x-.7,Sn-1,gt+It*28);it.position.set(F.x-1,103,gt+xt-6)})}let Ot=new Se({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),Ee=y(15921388,{roughness:.4}),ne=(F,ht,xt,it,ft=[[xt,F-xt]])=>{let ut=new Ue;ut.moveTo(0,0),ut.lineTo(F,0),ut.lineTo(F,ht),ut.lineTo(0,ht),ut.closePath();for(let[gt,It]of ft){let zt=new wn;zt.moveTo(gt,xt),zt.lineTo(gt,ht-xt),zt.lineTo(It,ht-xt),zt.lineTo(It,xt),zt.closePath(),ut.holes.push(zt)}let Rt=new ke(new Ze(ut,{depth:it,bevelEnabled:!1}).translate(0,0,-it/2),rt);return Rt.castShadow=Rt.receiveShadow=!0,Rt},ue=(F,ht)=>{let xt=new ke(new tn(F,ht),Ot);return xt.position.set(F/2,ht/2,0),xt},V=(F,ht,xt,it,ft,ut,Rt,gt)=>{let It=new ke(new He(ht,xt,it),gt);return It.position.set(ft,ut,Rt),It.castShadow=It.receiveShadow=!0,F.add(It),It},R=(()=>{let F=document.createElement("canvas");F.width=256,F.height=32;let ht=F.getContext("2d");return ht.drawImage(mt,0,0,256,256,0,0,256,32),ht.fillStyle="rgba(255,230,180,.35)",ht.fillRect(0,2,256,5),ht.fillStyle="rgba(50,25,0,.55)",ht.fillRect(0,26,256,6),F})();for(let F of ci){let[ht,xt,it,ft]=F.rect,ut=F.outer==="n"||F.outer==="s",Rt=ut?it-ht:ft-xt,gt=F.z1-F.z0,It=Nt(new Le,"shutter",F.id),[zt,Vt,Ft]={n:[ht,xt,0],s:[it,ft,Math.PI],e:[it,xt,-Math.PI/2],w:[ht,ft,Math.PI/2]}[F.outer];It.position.set(zt,F.z0,Vt),It.rotation.y=Ft,It.userData.wall=ut?[1,xt]:[0,ht],d.add(It);let $t=F.outer==="s"||F.outer==="w",ye=F.sashes.length,Qt=Rt/ye,ee=F.sashes.map((Oe,je)=>[je*Qt,(je+1)*Qt]),Te=ne(Rt,gt,6,7,ee.map(([Oe,je],an)=>[Oe+(an?3:6),je-(an<ye-1?3:6)]));Te.position.z=F.depth,It.add(Te),F.sashes.forEach((Oe,je)=>{let[an,ir]=ee[$t?ye-1-je:je],oo=an+(an===0?4:1),Zu=ir-(ir===Rt?4:1),Ma=Zu-oo,Sa=gt-8;if(!Oe){let ba=ue(Ma,Sa);ba.position.set((oo+Zu)/2,gt/2,F.depth),It.add(ba);return}let ao=Nt(new Le,"window",Oe);ao.position.set(oo,4,F.depth+(F.psk?7.5:4.5));let Sm=ne(Ma,Sa,F.psk?8:7,5);ao.add(Sm,ue(Ma,Sa));let bm=an===0&&ye>1?Ma-3.5:3.5;V(ao,2,12,2.5,bm,Math.min(Sa*.45,100),4,L),It.add(ao),se.set(`okno:${Oe}`,ba=>{ao.rotation.x=un.degToRad(ba)})});let Pe=Math.min(17,gt*.22),Ke=F.depth-4.5,ve=Nt(new Le,"shutter",F.id);V(ve,Rt,Pe,Ke,Rt/2,gt-Pe/2,Ke/2,C);for(let Oe of[2,Rt-2])V(ve,4,gt-Pe,5,Oe,(gt-Pe)/2,6,C);let fe=new En(R);fe.colorSpace=ge,fe.wrapS=fe.wrapT=bn;let Ve=V(ve,Rt-6,1,2,Rt/2,0,6,m.apply(new Se({map:fe,roughness:.6})));if(It.add(ve),se.set(`roleta:${F.id}`,Oe=>{let je=Math.max(0,Math.min(1,Oe))*(gt-Pe);Ve.visible=je>.5,Ve.scale.y=Math.max(je,.5),Ve.position.y=gt-Pe-je/2,fe.repeat.set(1,je/5.5)}),F.z0>0){let Oe=ut?ft-xt:it-ht;V(It,Rt+8,3,14,Rt/2,1.5,Oe+2,F.id.startsWith("pokoj_")?C:Ee)}}let _t=new qo(16777215,10131087,1.9);p.add(_t);let Pt=new Wr(16774374,1.15);Pt.position.set(-600,1400,700),Pt.castShadow=!0,Pt.shadow.mapSize.set(2048,2048),Object.assign(Pt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),Pt.shadow.bias=-4e-4,Pt.shadow.normalBias=1.2,p.add(Pt);let Ct=new Wr(16777215,.75);Ct.position.set(-350,1400,500),p.add(Ct);{let ht=[[2,2],[_e.w-2,2],[_e.w-2,_e.d-2],[932.5,_e.d-2],[932.5,892],[383.5,892],[383.5,_e.d-2],[2,_e.d-2]],xt=new ke(new ai(new Ue(ht.map(([it,ft])=>new Tt(it,-ft)))).rotateX(-Math.PI/2),new Ln({colorWrite:!1,depthWrite:!1,side:Re}));if(xt.position.set(-_e.w/2,e-.8,-_e.d/2),a&&(xt.scale.x=-1,xt.position.x*=-1),xt.castShadow=!0,p.add(xt),h!==void 0){let it=Zn.over,ft=new Ue([[-it,-it],[_e.w+it,-it],[_e.w+it,_e.d+it],[-it,_e.d+it]].map(([It,zt])=>new Tt(It,-zt)));ft.holes.push(new wn(ht.map(([It,zt])=>new Tt(It,-zt))));let ut=new ke(new ai(ft).rotateX(-Math.PI/2),xt.material);ut.position.copy(xt.position).setY(Zn.soffit),ut.scale.copy(xt.scale),ut.castShadow=!0;let Rt=[];for(let{dir:It,pts:zt}of Uu(e)){let[Vt,Ft]=[0,1].map(Qt=>(zt[0][Qt]+zt[2][Qt])/2),$t=[Vt+It[0]*5,Ft+It[1]*5];if(!It[2]&&zt.some(Qt=>Qt[2]>0)&&($t[0]<0||$t[1]<0||$t[0]>_e.w||$t[1]>_e.d||$t[0]>383.5&&$t[0]<932.5&&$t[1]>894))for(let Qt of[0,1,2,0,2,3])Rt.push(zt[Qt][0]-It[0]*4,zt[Qt][2],zt[Qt][1]-It[1]*4)}let gt=new ke(new De().setAttribute("position",new ce(Rt,3)),xt.material);gt.position.copy(xt.position).setY(0),gt.scale.copy(xt.scale),gt.castShadow=!0,p.add(ut,gt)}}let Lt=new Pn(24,1,100,2e4),Ht=[];for(let F of[-_e.w/2,_e.w/2])for(let ht of[-_e.d/2-260,_e.d/2+120])for(let xt of[-47,e])Ht.push(new Ts(F,xt,ht));let At=[];{let F=_e.w/2+Zn.over+5,ht=_e.d/2+Zn.over+5;for(let xt of[-F,F])for(let it of[-ht,ht])for(let ft of[-47,270])At.push(new Ts(xt,ft,it));for(let xt of[-190,190])At.push(new Ts(xt,600,0))}let Et=!1,Gt=!1,Jt=new Ts(0,0,-50),nt=3e3,wt=(F,ht)=>{let xt=un.degToRad(F),it=un.degToRad(ht);Lt.position.set(Math.sin(it)*Math.cos(xt),Math.sin(xt),Math.cos(it)*Math.cos(xt)).multiplyScalar(nt).add(Jt),Lt.lookAt(Jt),Lt.updateMatrixWorld()},Dt=50,kt=F=>{let[ht,xt,it,ft]=te.rect,ut=[];for(let Rt of[ht,it])for(let gt of[xt,ft])for(let It of[0,e])ut.push(d.localToWorld(new Ts(Rt,It,gt)));d.localToWorld(Jt.set((ht+it)/2,e*.36,(xt+ft)/2)),nt=1500;for(let Rt=0;Rt<6;Rt++){let gt=0;for(let It=0;It<360;It+=30){wt(Dt,It);for(let zt of ut){let Vt=zt.clone().project(Lt);gt=Math.max(gt,Math.abs(Vt.x),Math.abs(Vt.y))}}nt*=gt/.9}wt(Dt,F)},Yt=()=>{if(te)return kt(on.getAzimuthalAngle()*un.RAD2DEG);let F=Et?9:n,ht=Et?24:s,xt=Et?At:Ht;Jt.set(0,0,-50);for(let it=0;it<8;it++){wt(F,ht);let ft=xt.map(Vt=>Vt.clone().project(Lt)),ut=ft.map(Vt=>Vt.x),Rt=ft.map(Vt=>Vt.y),gt=(Math.max(...ut)+Math.min(...ut))/2,It=(Math.max(...Rt)+Math.min(...Rt))/2,zt=Math.tan(un.degToRad(Lt.fov/2))*nt;Jt.addScaledVector(new Ts().setFromMatrixColumn(Lt.matrixWorld,0),gt*zt*Lt.aspect),Jt.addScaledVector(new Ts().setFromMatrixColumn(Lt.matrixWorld,1),It*zt),nt*=Math.max((Math.max(...ut)-Math.min(...ut))/2,(Math.max(...Rt)-Math.min(...Rt))/2)/.96}wt(F,ht)},Zt=0,ae=()=>{Zt||(Zt=requestAnimationFrame(()=>{Zt=0,tr()}))},Ut=d.children.filter(F=>F.isSprite),te=null,re=0,Xt=0,be=[[1,0],[0,1],[-1,0],[0,-1]].map(([F,ht])=>new Bn(new Ts(F,0,ht),0)),en=new ke(new tn(2,2),new li({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));en.frustumCulled=!1;let Gn=new Fs;Gn.add(en);let Qr=[];d.updateWorldMatrix(!0,!0);{let F=d.matrixWorld.clone().invert(),ht=new oi,xt=it=>{if(it.isMesh&&!it.userData.wall&&!it.userData.keep){let{min:ft,max:ut}=ht.setFromObject(it).applyMatrix4(F),Rt=ft.y>20&&Ou((ft.x+ut.x)/2,(ft.z+ut.z)/2,20),gt=Rt&&Fu(Rt).rect;gt&&[[ut.x-gt[0],ft.x-gt[0]],[ut.z-gt[1],ft.z-gt[1]],[gt[2]-ft.x,gt[2]-ut.x],[gt[3]-ft.z,gt[3]-ut.z]].forEach(([It,zt],Vt)=>{It>0&&(It<3.95||It<12&&It+zt<1)&&(it.userData.wall=[Vt%2,gt[Vt]])})}it.userData.wall?Qr.push(it):it.children.forEach(xt)};xt(d)}let Qs=new Fs,to=Qs.add(new Le).children[0];to.matrixAutoUpdate=!1,to.matrix.copy(d.matrixWorld);let eo=[0,1,2,3].map(()=>{let F=new ke(new tn(1,e),new Ln({color:4146509,side:Re}));return F.visible=!1,to.add(F),F}),no=F=>{let ht=F.userData.wall;return ht&&[ht[0],ht[0]+2].some(xt=>te.near[xt]&&Math.abs(ht[1]-te.rect[xt])<40)},Ri=()=>{let F=d.worldToLocal(Lt.position.clone()),{rect:ht,walls:xt}=te;te.near=[],te.at=[],be.forEach((it,ft)=>{let ut=ft<2?-1:1,Rt=ut*((ft%2?F.z:F.x)-ht[ft])>0,gt=ht[ft]+ut*(Rt?xt[ft]?-.2:0:xt[ft]&&xt[ft]-.3);te.near[ft]=Rt,te.at[ft]=gt,it.normal.set(ft%2?0:-ut,0,ft%2?-ut:0),it.constant=ut*gt,it.applyMatrix4(d.matrixWorld)})},tr=()=>{if(f.render(p,Lt),!te||!re)return;Ri();let F=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,en.material.uniforms.a.value=.74*re,f.render(Gn,Lt),f.clearDepth(),f.clippingPlanes=be;let ht=Qr.filter(it=>it.visible&&no(it));ht.forEach(it=>{it.visible=!1});let xt=0;for(let it=0;it<4;it++)for(let ft of[(it+1)%4,(it+3)%4]){if(te.near[it]||!te.walls[it]||!te.near[ft]||!te.walls[ft])continue;let ut=eo[xt++],Rt=it<2?-1:1,gt=te.rect[it]+Rt*(te.walls[it]-.8)/2,It=te.at[ft]+(ft<2?-.05:.05);ut.scale.x=te.walls[it]+.8,ut.rotation.y=it%2?Math.PI/2:0,ut.position.set(it%2?It:gt,e/2,it%2?gt:It),ut.visible=!0}f.render(p,Lt);for(let it of ht)it.visible=!0;f.clippingPlanes=[],f.render(Qs,Lt);for(let it of eo)it.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=F},on=new Bc(Lt,f.domElement);on.enabled=l,on.enablePan=!1,on.minPolarAngle=.02,on.maxPolarAngle=Math.PI/2.6,on.addEventListener("change",ae);let io=()=>{on.maxPolarAngle=Et?un.degToRad(99):te?un.degToRad(84):Math.PI/2.6,on.minDistance=te?nt*.35:0,on.maxDistance=te?nt*1.4:1/0},er=()=>{let F=new ms().setFromVector3(Lt.position.clone().sub(on.target));return{t:on.target.clone(),r:F.radius,el:90-F.phi*un.RAD2DEG,az:F.theta*un.RAD2DEG}},so=(F,ht=!0)=>{cancelAnimationFrame(Xt),Xt=0;let xt=er(),it=re,ft=F?1:0,ut=te;te=F?{id:F,...Fu(F)}:null,di=!1,Yt();let Rt={t:Jt.clone(),r:nt,el:F?Dt:n,az:F?wi.find(Vt=>Vt.id===F).view??xt.az:s};Rt.az=xt.az+((Rt.az-xt.az+540)%360+360)%360-180,te??=ut,Ut.forEach(Vt=>{Vt.visible=!F&&!Et});let gt=performance.now(),It=un.lerp,zt=Vt=>{let Ft=ht?Math.min(1,Math.max(0,Vt-gt)/650):1,$t=Ft*Ft*(3-2*Ft);if(Jt.lerpVectors(xt.t,Rt.t,$t),nt=It(xt.r,Rt.r,$t),re=It(it,ft,$t),wt(It(xt.el,Rt.el,$t),It(xt.az,Rt.az,$t)),Ft<1){on.enabled=!1,Xt=requestAnimationFrame(zt),tr();return}Xt=0,F||(te=null),on.target.copy(Jt),io(),on.enabled=l,on.update(),ae()};zt(gt)},Ps=0,di=!1;on.addEventListener("start",()=>{di=!0});let ro=()=>{let F=i.clientWidth,ht=i.clientHeight;!F||!ht||(f.setSize(F,ht),Lt.aspect=F/ht,Lt.updateProjectionMatrix(),!di&&!Xt&&(Yt(),on.target.copy(Jt),io(),on.update()),ae())},Vi=Xp({wash:m,oak:mt,wallHeight:e}),pi=h===void 0?null:kp(d,e),ya={},va={},nr=new Map,Is=null,P=null,lt=!0;pi&&(pi.cover(d),pi.cover(Vi.group),Object.assign(Pt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let St=new oe(10335452),yt=new oe(16777215),vt=new oe(14673646),qt=new oe(15791615),ie=()=>{let{azimuth:F,elevation:ht,weather:xt}=Is,it=Dp(ht,xt),ft=pi.uniforms;lt&&(P=Fp(ya,va),pi.fill(P),lt=!1);let ut=qt.clone().lerp(vt,xt.clouds);if(ft.uDark.value.copy(St).lerp(yt,it.dusk*.6).multiplyScalar(.33),ft.uDayIn.value.copy(ut).multiplyScalar(it.day*.78),ft.uDayOut.value.copy(St).multiplyScalar(.263*(1-it.dusk)).add(ut.multiplyScalar(it.day)),_t.intensity=1.9,_t.color.set(16777215),Ct.intensity=.75,dt.emissiveIntensity=.32*(.35+.65*it.day),ht>-.6){let[Rt,gt,It]=Ip(F,Math.max(ht,.5),h);Pt.position.set(a?-Rt:Rt,gt,It).multiplyScalar(1700),Pt.color.set(16774114).lerp(new oe(16751698),it.warm**2),Pt.intensity=2.3*it.direct}else Pt.position.set(-600,1400,700),Pt.color.set(11453678),Pt.intensity=.22*(1-it.dusk);for(let[Rt,gt]of nr){let It=wi.find(Vt=>Vt.id===Rt),zt=.33+.78*it.day*Bp(P,It.rect);if(Math.abs((g[Rt]??1)-zt)>.02){g[Rt]=zt;for(let Vt of gt.values())Vt()}}},Wt=(F,ht,xt)=>{pi&&(nr.has(F)||nr.set(F,new Map),nr.get(F).set(ht,xt)),xt()},Kt={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},he=()=>{if(Is)return ie();let F=Et&&Gt;_t.intensity=F?.5:1.9,_t.color.set(F?10335452:16777215),Pt.intensity=F?.22:1.15,Pt.color.set(F?11453678:16774374),Ct.intensity=F?.1:.75},me=F=>{F!==Et&&(te&&so(null,!1),Et=F,F?d.add(Vi.group):d.remove(Vi.group),Ut.forEach(ht=>{ht.visible=!F}),m.uniforms.uOutside.value=F?1:0,at(),he(),di=!1,ro())},Ce=new ResizeObserver(ro);Ce.observe(i);let le=new Ko,we=null,Je=0;return f.domElement.addEventListener("pointerdown",F=>{we=[F.clientX,F.clientY],Je=F.timeStamp}),f.domElement.addEventListener("pointerup",F=>{if(!we||Math.hypot(F.clientX-we[0],F.clientY-we[1])>6)return;let ht=f.domElement.getBoundingClientRect();if(le.setFromCamera(new Tt((F.clientX-ht.left)/ht.width*2-1,1-(F.clientY-ht.top)/ht.height*2),Lt),Xt)return;te&&Ri();let xt=ft=>{for(;ft;ft=ft.parent)if(no(ft))return!0;return!1},it=le.intersectObjects(d.children,!0).find(ft=>!ft.object.isSprite&&ft.object.visible&&(!te||be.every(ut=>ut.distanceToPoint(ft.point)>=0)&&!xt(ft.object)));if(it&&u&&!Et&&!te&&F.timeStamp-Je<500){let ft=it.point.clone();it.face&&ft.addScaledVector(it.face.normal.clone().transformDirection(it.object.matrixWorld),20),d.worldToLocal(ft);let ut=Ou(ft.x,ft.z);ut&&u(ut);return}for(let ft=it?.object;ft;ft=ft.parent)if(ft.userData.tap){c?.(...ft.userData.tap);break}}),f.domElement.addEventListener("dblclick",()=>{di=!1,ro()}),{set(F,ht){if(se.get(F)?.(ht),at(),pi&&!F.startsWith("okno:")){let xt=F.startsWith("roleta:"),it=$s.find(ft=>ft.id===F);xt?ya[F.slice(7)]=ht:va[F]=Math.min(1,.015*((it??Ms).glass??0)+(it?ht/60:ht)),lt=!0,Is&&!Ps&&(Ps=requestAnimationFrame(()=>{Ps=0,he(),ae()}))}ae()},setNature(F){pi&&(Is=F,he(),ae())},setRoomLight(F,ht,xt=[255,196,110],it=1){let ft=q.get(F)?.material;if(!ft)return;ft.emissive.setRGB(xt[0]/255,xt[1]/255,xt[2]/255,ge),ft.emissiveMap=ft.map;let ut=ht?.25+.55*it:0;ft.emissiveIntensity=ut*(["wc","garderoba","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap"].includes(F)?.08:1);let Rt={wc:U.setPlafon,lazienka:B.setCeiling,wiatrolap:N.setCeiling,garderoba:O.setCeiling,pokoj_pd:K.setCeiling,pokoj_pn:H.setCeiling}[F];Rt&&Wt(F,"sufit",()=>Rt(ht,xt,it)),ae()},setLamp(F,ht,xt,it){let ft={lustro_wc:U.setLamp,panele_pn:H.setTiles,pasek_pd:K.setStrip}[F]??(bp.includes(F)&&((...ut)=>z.setLamp(F,...ut)));F==="pasek_pd"?(ft(ht,xt,it),Wt("pokoj_pd",F,K.adapt)):ft&&Wt(Kt[F],F,()=>ft(ht,xt,it)),ae()},setPicture(F,ht){K.setPicture(F,ht),ae()},setOutside:me,zoomTo(F){Et||so(F)},setNight(F){F!==Gt&&(Gt=F,he(),ae())},setOutdoor(F,ht,xt,it){Vi.set(F,ht,xt,it),ae()},setLeds(F,ht){(F==="pasek_pd"?K:Vi).setLeds(ht),ae()},setSeason(F){Vi.setSeason(F),ae()},dispose(){Ce.disconnect(),cancelAnimationFrame(Zt),cancelAnimationFrame(Ps),cancelAnimationFrame(Xt),on.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var Bu=[...$s.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Ms.id,key:Ms.id,kind:"door",open:.25,idle:.25},...ci.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:i.z1-i.z0>=200?8:13,idle:0})))],zu=ci.map(i=>i.id);function Zp(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function $p(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Jp(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Kp(i,t){return t[i?.season]?.state==="on"}function _a(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function jp(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Zc(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var $c=i=>i?`"${i}" `:"";function Qp(i,t=""){if(typeof i!="boolean")throw new TypeError($c(t)+"expected boolean, got type="+typeof i);return i}function ku(i,t=""){if(typeof i!="number")throw new TypeError($c(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError($c(t)+"expected integer >= 0, got "+i);return i}function $n(i,t,e=""){if(Zc(i)&&(t===void 0||i.length===t))return i;t!==void 0&&ku(t,"length");let n=Zc(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=$c(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Jc(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var As=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function h1(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function u1(i){for(let t=0;t<i.length;t++)i[t]=h1(i[t]);return i}var Kc=As?i=>i:u1;function Ks(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function tm(i,t){if(i=$n(i),t=$n(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function Hu(i,t,e=0){for(let n=e;n<i.length;n++)if(Zc(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function f1(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var em=(i,t)=>{function e(n,...s){if($n(n,void 0,"key"),i.nonceLength!==void 0){let h=s[0];$n(h,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=sm(h)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||Hu(s,!1,o),i.withAAD&&s[o]!==void 0&&$n(s[o],void 0,"AAD");let a=t(n,...s),l=(h,f)=>{if(f!==void 0){if(h!==2)throw new TypeError("cipher output not supported");$n(f,void 0,"output")}},c=!1;return{encrypt(h,f){return c=f1(c),$n(h,void 0,"data"),l(a.encrypt.length,f),a.encrypt(h,f)},decrypt(h,f){if($n(h,void 0,"data"),r&&h.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return l(a.decrypt.length,f),a.decrypt(h,f)}}}return Object.assign(e,i),e};function nm(i,t,e=!0){if(ku(i,"expectedLength"),Qp(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if($n(t,i,"output"),e&&!im(t))throw new Error("invalid output, must be aligned");return t}function im(i){return i.byteOffset%4===0}function sm(i){$n(i);let t=new Uint8Array(i.length);return t.set(i),t}function ze(i,t){return i<<t|i>>>32-t}function Gu(i,t,e,n,s){let r=nm(i,t,!1);if(t&&(Ks(r,e)||Ks(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Ks(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var rm=4194304,Jn=1/4194304,p1=1/4294967296;function om(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*Jn),i[t+r]=o-e*rm}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*Jn),i[t]=s-e*rm;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function m1(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],a=20*e,l=20*n,c=20*s,u=20*r,h=20*o;i[12]=t*t+e*h+n*u+s*c+r*l+o*a,i[13]=t*e+e*t+n*h+s*u+r*c+o*l,i[14]=t*n+e*e+n*t+s*h+r*u+o*c,i[15]=t*s+e*n+n*e+s*t+r*h+o*u,i[16]=t*r+e*s+n*n+s*e+r*t+o*h,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,om(i,12)}function Vu(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],a=i[4],l=i[5],c=i[6],u=i[7],h=i[8],f=i[9],p=i[10],d=i[11],v=i[12],m=i[13],g=i[14],x=i[15],E=i[16],y=i[17],w=20*u,S=20*h,_=20*f,M=20*p,A=20*d,b=20*m,T=20*g,U=20*x,D=20*E,k=20*y;for(let G=0;G<e;G+=8){let st=t[G],Q=t[G+1],X=t[G+2],W=t[G+3],q=t[G+4],z=t[G+5],H=t[G+6],K=t[G+7];n+=st&4194303,s+=(st>>>22|Q<<10)&4194303,r+=(Q>>>12|X<<20)&4194303,o+=X>>>2&4194303,a+=(X>>>24|W<<8)&4194303,l+=W>>>14|262144;let B=q&4194303,N=(q>>>22|z<<10)&4194303,O=(z>>>12|H<<20)&4194303,at=H>>>2&4194303,j=(H>>>24|K<<8)&4194303,pt=K>>>14|262144,ct=n*v+s*k+r*D+o*U+a*T+l*b+B*c+N*A+O*M+at*_+j*S+pt*w,mt=n*m+s*v+r*k+o*D+a*U+l*T+B*u+N*c+O*A+at*M+j*_+pt*S,et=n*g+s*m+r*v+o*k+a*D+l*U+B*h+N*u+O*c+at*A+j*M+pt*_,rt=n*x+s*g+r*m+o*v+a*k+l*D+B*f+N*h+O*u+at*c+j*A+pt*M,C=n*E+s*x+r*g+o*m+a*v+l*k+B*p+N*f+O*h+at*u+j*c+pt*A,I=n*y+s*E+r*x+o*g+a*m+l*v+B*d+N*p+O*f+at*h+j*u+pt*c,L=ct*Jn|0,Z=mt*Jn|0,$=et*Jn|0,tt=rt*Jn|0,ot=C*Jn|0,Mt=I*Jn|0,dt=(ct&4194303)+Mt*20,bt=(mt&4194303)+L,Y=(et&4194303)+Z,Bt=(rt&4194303)+$,Nt=(C&4194303)+tt,se=(I&4194303)+ot;n=(dt&4194303)+(se>>>22)*20,s=(bt&4194303)+(dt>>>22),r=(Y&4194303)+(bt>>>22),o=(Bt&4194303)+(Y>>>22),a=(Nt&4194303)+(Bt>>>22),l=(se&4194303)+(Nt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=a,i[5]=l}function jc(i,t,e,n,s,r=262144){let o=i[6],a=i[7],l=i[8],c=i[9],u=i[10],h=i[11],f=20*a,p=20*l,d=20*c,v=20*u,m=20*h,g=i[0]+(t&4194303),x=i[1]+((t>>>22|e<<10)&4194303),E=i[2]+((e>>>12|n<<20)&4194303),y=i[3]+(n>>>2&4194303),w=i[4]+((n>>>24|s<<8)&4194303),S=i[5]+(s>>>14|r),_=g*o+x*m+E*v+y*d+w*p+S*f,M=g*a+x*o+E*m+y*v+w*d+S*p,A=g*l+x*a+E*o+y*m+w*v+S*d,b=g*c+x*l+E*a+y*o+w*m+S*v,T=g*u+x*c+E*l+y*a+w*o+S*m,U=g*h+x*u+E*c+y*l+w*a+S*o,D=_*Jn|0,k=M*Jn|0,G=A*Jn|0,st=b*Jn|0,Q=T*Jn|0,X=U*Jn|0,W=(_&4194303)+X*20,q=(M&4194303)+D,z=(A&4194303)+k,H=(b&4194303)+G,K=(T&4194303)+st,B=(U&4194303)+Q;i[0]=(W&4194303)+(B>>>22)*20,i[1]=(q&4194303)+(W>>>22),i[2]=(z&4194303)+(q>>>22),i[3]=(H&4194303)+(z>>>22),i[4]=(K&4194303)+(H>>>22),i[5]=(B&4194303)+(K>>>22)}function Wu(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&m1(i)}function am(i,t,e,n){om(i,0);let s=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],u=s+5,h=u>>>22;u&=4194303;let f=r+h;h=f>>>22,f&=4194303;let p=o+h;h=p>>>22,p&=4194303;let d=a+h;h=d>>>22,d&=4194303;let v=l+h;h=v>>>22,v&=4194303;let m=c+h;h=m>>>20,m&=1048575;let g=-h,x=~g;s=s&x|u&g,r=r&x|f&g,o=o&x|p&g,a=a&x|d&g,l=l&x|v&g,c=c&x|m&g;let E=0;for(let y=0;y<4;y++){E=(y===0?(s|r<<22)>>>0:y===1?(r>>>10|o<<12)>>>0:y===2?(o>>>20|a<<2|l<<24)>>>0:(l>>>8|c<<14)>>>0)+t[y]+Math.floor(E*p1);let S=E|0;e[n+y*4]=S,e[n+y*4+1]=S>>>8,e[n+y*4+2]=S>>>16,e[n+y*4+3]=S>>>24}}function xa(i,t,e,n,s,r=20){let o=i[0],a=i[1],l=i[2],c=i[3],u=t[0],h=t[1],f=t[2],p=t[3],d=t[4],v=t[5],m=t[6],g=t[7],x=s,E=e[0],y=e[1],w=e[2],S=o,_=a,M=l,A=c,b=u,T=h,U=f,D=p,k=d,G=v,st=m,Q=g,X=x,W=E,q=y,z=w;for(let K=0;K<r;K+=2)S=S+b|0,X=ze(X^S,16),k=k+X|0,b=ze(b^k,12),S=S+b|0,X=ze(X^S,8),k=k+X|0,b=ze(b^k,7),_=_+T|0,W=ze(W^_,16),G=G+W|0,T=ze(T^G,12),_=_+T|0,W=ze(W^_,8),G=G+W|0,T=ze(T^G,7),M=M+U|0,q=ze(q^M,16),st=st+q|0,U=ze(U^st,12),M=M+U|0,q=ze(q^M,8),st=st+q|0,U=ze(U^st,7),A=A+D|0,z=ze(z^A,16),Q=Q+z|0,D=ze(D^Q,12),A=A+D|0,z=ze(z^A,8),Q=Q+z|0,D=ze(D^Q,7),S=S+T|0,z=ze(z^S,16),st=st+z|0,T=ze(T^st,12),S=S+T|0,z=ze(z^S,8),st=st+z|0,T=ze(T^st,7),_=_+U|0,X=ze(X^_,16),Q=Q+X|0,U=ze(U^Q,12),_=_+U|0,X=ze(X^_,8),Q=Q+X|0,U=ze(U^Q,7),M=M+D|0,W=ze(W^M,16),k=k+W|0,D=ze(D^k,12),M=M+D|0,W=ze(W^M,8),k=k+W|0,D=ze(D^k,7),A=A+b|0,q=ze(q^A,16),G=G+q|0,b=ze(b^G,12),A=A+b|0,q=ze(q^A,8),G=G+q|0,b=ze(b^G,7);let H=0;n[H++]=o+S|0,n[H++]=a+_|0,n[H++]=l+M|0,n[H++]=c+A|0,n[H++]=u+b|0,n[H++]=h+T|0,n[H++]=f+U|0,n[H++]=p+D|0,n[H++]=d+k|0,n[H++]=v+G|0,n[H++]=m+st|0,n[H++]=g+Q|0,n[H++]=x+X|0,n[H++]=E+W|0,n[H++]=y+q|0,n[H++]=w+z|0}var ss=Uint32Array.of(1634760805,857760878,2036477234,1797285236),Hn=new Uint32Array(8),Ai=new Uint32Array(3),Rs=new Uint32Array(4),g1=Rs.subarray(1),Cs=new Uint8Array(64),$e=new Uint32Array(Cs.buffer),gm=new Uint8Array(4096),lm=new Int32Array(gm.buffer),rs=new Float64Array(18),js=new Uint32Array(4),Xu=new Uint8Array(16);function dn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var _1=4294967294*64;function cm(i){if(i>_1)throw new Error("arx: counter overflow")}function hm(i,t,e){i.length!==32&&$n(i,32,"arx key");for(let n=0;n<8;n++)Hn[n]=dn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)Rs[n]=dn(t,n*4);xa(ss,Hn,g1,$e,Rs[0]),Hn[0]=$e[0]-ss[0]|0,Hn[1]=$e[1]-ss[1]|0,Hn[2]=$e[2]-ss[2]|0,Hn[3]=$e[3]-ss[3]|0,Hn[4]=$e[12]-Rs[0]|0,Hn[5]=$e[13]-Rs[1]|0,Hn[6]=$e[14]-Rs[2]|0,Hn[7]=$e[15]-Rs[3]|0,Ai[0]=0,Ai[1]=dn(t,16),Ai[2]=dn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Ai[0]=dn(t,0),Ai[1]=dn(t,4),Ai[2]=dn(t,8)}}function um(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(As&&((i.byteOffset|t.byteOffset)&3)===0){let o=Jc(i),a=Jc(t),l=n/4;for(let c=0;c<l;c+=16,s++){xa(ss,Hn,Ai,$e,s);for(let u=0;u<16;u++)a[c+u]=o[c+u]^$e[u]}}else for(let o=0;o<n;o+=64,s++){xa(ss,Hn,Ai,$e,s),As||Kc($e);for(let a=0;a<64;a++)t[o+a]=i[o+a]^Cs[a]}let r=e-n;if(r>0){xa(ss,Hn,Ai,$e,s),As||Kc($e);for(let o=0;o<r;o++)t[n+o]=i[n+o]^Cs[o]}}function fm(i){let t=i.length,e=0;if(t>=128&&As){let r=t-t%32;if((i.byteOffset&3)===0)Vu(rs,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);gm.set(i.subarray(e,e+o)),Vu(rs,lm,o>>>2),e+=o}lm.fill(0)}}let n=t-t%16;for(;e<n;e+=16)jc(rs,dn(i,e),dn(i,e+4),dn(i,e+8),dn(i,e+12));let s=t-n;if(s>0){$e.fill(0,0,4);for(let r=0;r<s;r++)Cs[r]=i[n+r];jc(rs,dn(Cs,0),dn(Cs,4),dn(Cs,8),dn(Cs,12))}}function dm(i,t,e,n,s){let r=t?t.length:0,o=As&&(i.length>=128||r>=128);if(s){for(let a=0;a<4;a++)js[a]=dn(s,16+a*4)>>>0;Wu(rs,dn(s,0),dn(s,4),dn(s,8),dn(s,12),o)}else xa(ss,Hn,Ai,$e,0),js[0]=$e[4],js[1]=$e[5],js[2]=$e[6],js[3]=$e[7],Wu(rs,$e[0]|0,$e[1]|0,$e[2]|0,$e[3]|0,o);r>0&&fm(t),i.length>0&&fm(i),jc(rs,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),am(rs,js,e,n)}function pm(i){Hn.fill(0),Ai.fill(0),Rs.fill(0),$e.fill(0),rs.fill(0),js.fill(0),i&&Xu.fill(0)}function mm(i){return i===void 0?void 0:$n(i,void 0,"AAD").subarray(0,i.length)}function x1(i){return(t,e,n,...s)=>(Hu(s,!0),{encrypt(r,o){let a=mm(n),l=r.length;cm(l);let c=Gu(l+16,o,t,e,a),u=c.subarray(0,l);try{hm(t,e,i);let h=r;return o&&Ks(r,u)&&r.byteOffset<u.byteOffset&&(u.set(r),h=u),um(h,u),dm(u,a,c,l),c}finally{pm(!1)}},decrypt(r,o){let a=mm(n),l=r.length-16;cm(l);let c=Gu(l,o,t,e),u=r.subarray(0,l),h=r.subarray(l);try{if(hm(t,e,i),dm(u,a,Xu,0),!tm(h,Xu))throw new Error("invalid tag");let f=u;return o&&Ks(u,c)&&u.byteOffset<c.byteOffset&&(c.set(u),f=c),um(f,c),c}finally{pm(!0)}}})}var _m=em({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},x1(!0));var xm=24,y1=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function ym(i,t){let e=new Uint8Array(i),n=t?_m(y1(t),e.subarray(0,xm)).decrypt(e.subarray(xm)):e;return JSON.parse(new TextDecoder().decode(n))}function vm(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var v1=100,M1=6e3;function Mm(i,t){let e,n,s,r=0,o=!1,a=Date.now(),l=()=>{a=Date.now();let u=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);u.protocol=u.protocol==="https:"?"wss:":"ws:";let h=e=new WebSocket(u);h.onmessage=f=>{o||h!==e||(a=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},v1)))}},c=setInterval(()=>{if(document.hidden){a=0,e?.close();return}Date.now()-a<M1||(s&&t(s=null),e?.close(),l())},2e3);return l(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var S1=[255,253,250],qu=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),b1={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople"},Yu=class extends HTMLElement{setConfig(t){for(let e of Object.keys(t.rooms||{}))if(!wi.some(n=>n.id===e))throw new Error(`Nieznane pomieszczenie: ${e}`);for(let[e,n]of[["doors","door"],["windows","window"]])for(let s of Object.keys(t[e]||{}))if(!Bu.some(r=>r.id===s&&r.kind===n))throw new Error(`Nieznane ${e}: ${s}`);for(let e of Object.keys(t.shutters||{}))if(!zu.includes(e))throw new Error(`Nieznana roleta: ${e}`);for(let e of Object.keys(t.lamps||{}))if(!Lu.includes(e))throw new Error(`Nieznana lampa: ${e}`);for(let e of Object.keys(t.outdoor||{}))if(!Vc.includes(e))throw new Error(`Nieznane światło zewnętrzne: ${e}`);if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");this._config=t,this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._scene?.dispose(),this._scene=null,this._last=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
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
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=(r,o)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:r,onclick:o}));this._backButton=s("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=s("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Vc.filter(r=>t.outdoor?.[r]?.entity).map(r=>[r,s(b1[r],()=>{let o=t.outdoor[r];this._hass?.callService("homeassistant",_a(o,this._hass.states)?"turn_off":"turn_on",{entity_id:o.master||o.entity}),o.master&&this._hass?.states[o.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:o.entity})})]);try{this._scene=Yp(e.querySelector(".view"),{wallHeight:Math.max(235,t.wall_height??mp),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([r,o])=>[r,o.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:r=>this._zoomTo(r),onTap:(r,o)=>{let a=this._config,l={room:a.rooms?.[o]?.light,door:a.doors?.[o]?.entity,window:a.windows?.[o]?.entity??a.shutters?.[ci.find(c=>c.sashes.includes(o))?.id]?.entity,shutter:a.shutters?.[o]?.entity,lamp:qu(a,o)}[r];l&&(r==="room"||r==="lamp"?this._hass?.callService("homeassistant","toggle",{entity_id:l}):this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:l},bubbles:!0,composed:!0})))}})}catch(r){console.error("floorplan-3d-card",r),n.remove();let o=e.querySelector(".view");o.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",o.textContent=`Nie udało się uruchomić widoku 3D: ${r.message}`;return}t.daylight&&(this._clock=setInterval(()=>this._syncNature(),6e4)),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?ym(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(_p.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await qp(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_zoomTo(t){this._zoom=t,this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||wi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=t.lamps?.pasek_pd,r=o=>e[o.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&_a(n,e)?r(n):void 0,30),this._watch("pasek_pd",!this._outside&&s&&e[s.entity]?.state==="on"?r(s):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=Mm(e,o=>{r.leds=o&&vm(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",_a(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[qu(e,t)],s=t==="lustro_wc"?Jp(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??S1;this._scene.setLamp(t,n?.state==="on",s,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?zp(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:Lp(e.states[t.weather])},a=this._nature;a&&Math.abs(a.azimuth-o.azimuth)<.5&&Math.abs(a.elevation-o.elevation)<.15&&a.weather.clouds===o.weather.clouds&&a.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){if(!this._scene)return;this._syncNature();let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(o=>o.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(o=>Object.values(t[o]||{}).flatMap(a=>[a.entity,a.master,a.live])),t.outdoor?.sople?.season,t.night?.entity].map(o=>e[o]);if(this._last&&s.every((o,a)=>o===this._last[a]))return;this._last=s;for(let[o,{light:a,color:l}]of Object.entries(t.rooms||{})){let c=e[a];this._scene.setRoomLight(o,c?.state==="on",c?.attributes?.rgb_color??l,(c?.attributes?.brightness??255)/255)}for(let o of Lu)(!this._live[o]?.leds||e[qu(t,o)]?.state!=="on")&&this._plainLamp(o);let r=Vc.map(o=>{let a=e[t.outdoor?.[o]?.entity],l=_a(t.outdoor?.[o],e);return o==="led_front"?(!l||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(o,l,a?.attributes?.rgb_color??void 0,(a?.attributes?.brightness??255)/255),this._chips.find(([c])=>c===o)?.[1].classList.toggle("on",l),l});this._season=Kp(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(jp(t.night,e,r.some(Boolean))),this._showView();for(let o of Bu){let a=(o.kind==="door"?t.doors:t.windows)?.[o.id];this._scene.set(o.key,Zp(o,a,e[a?.entity]))}for(let o of zu)this._scene.set(`roleta:${o}`,$p(e[t.shutters?.[o]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Yu),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
