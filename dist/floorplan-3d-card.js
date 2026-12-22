(()=>{var Xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fd=0,Ru=1,Bd=2;var gr=1,zd=2,vo=3,Ys=0,Wn=1,Re=2,xr=0,bo=1,as=2,Cu=3,Pu=4,xc=5;var _r=100,kd=101,Hd=102,Gd=103,Vd=104,_c=200,yc=201,Wd=202,Xd=203,Iu=204,Lu=205,qd=206,Yd=207,$d=208,Zd=209,jd=210,Kd=211,Jd=212,vc=213,bc=214,Fl=0,Bl=1,zl=2,Jr=3,kl=4,Hl=5,Gl=6,Vl=7,Du=0,Qd=1,tp=2,ls=0,Nu=1,Uu=2,Ou=3,Fu=4,Bu=5,zu=6,ku=7;var Hu=300,Rs=301,$s=302,Ta=303,Aa=304,wn=1e3,ns=1001,Wl=1002,_n=1003,Sc=1004;var Gu=1005;var yn=1006,ep=1007;var yr=1008;var gi=1009,Vu=1010,Wu=1011,So=1012,Mc=1013,qi=1014,ci=1015,Yi=1016,wc=1017,Ec=1018,vr=1020,Xu=35902,qu=35899,Yu=1021,$u=1022,$i=1023,rs=1026,cs=1027,Tc=1028,Ac=1029,Zs=1030,Rc=1031;var Cc=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,Nc=36196,Uc=37492,Oc=37496,Fc=37488,Bc=37489,La=37490,zc=37491,kc=37808,Hc=37809,Gc=37810,Vc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,$c=37816,Zc=37817,jc=37818,Kc=37819,Jc=37820,Qc=37821,th=36492,eh=36494,nh=36495,ih=36283,sh=36284,Da=36285,rh=36286;var Ko=2300,Xl=2301,Nl=2302,mu=2303,gu=2400,xu=2401,_u=2402;var np=3200;var oh=0,ip=1,Cs="",pe="srgb",Jo="srgb-linear",Qo="linear",en="srgb";var Ul=7680;var sp=519,rp=512,op=513,ap=514,Zu=515,lp=516,cp=517,ju=518,Ku=519,Ju=35044;var Qu="300 es",Di=2e3,Qr=2001;function ig(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=to("canvas");return i.style.display="block",i}var Wf={},eo=null;function ta(...i){let t="THREE."+i.shift();eo?eo("log",t,...i):console.log(t,...i)}function up(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=up(i);let t="THREE."+i.shift();if(eo)eo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function we(...i){i=up(i);let t="THREE."+i.shift();if(eo)eo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function is(...i){let t=i.join(" ");t in Wf||(Wf[t]=!0,Ee(...i))}function fp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var dp={[Fl]:Fl,[zl]:Gl,[kl]:kl,[Jr]:Hl,[Bl]:Bl,[Gl]:zl,[Vl]:Vl,[Hl]:Jr},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,Yo=Math.PI/180,no=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function og(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ag(i,t,e){return i!==t?(e-i)/(t-i):0}function $o(i,t,e){return(1-e)*i+e*t}function lg(i,t,e,n){return $o(i,t,1-Math.exp(-e*n))}function cg(i,t=1){return t-Math.abs(tf(i,t*2)-t)}function hg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ug(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function dg(i,t){return i+Math.random()*(t-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(Xf=i);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gg(i){return i*Yo}function xg(i){return i*no}function _g(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Na(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vg(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*p,a*d,l*c);break;case"YXY":i.set(a*d,l*h,a*p,l*c);break;case"ZYZ":i.set(a*p,a*d,l*h,l*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rn={DEG2RAD:Yo,RAD2DEG:no,generateUUID:Ps,clamp:Be,euclideanModulo:tf,mapLinear:og,inverseLerp:ag,lerp:$o,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:fg,randFloat:dg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:_g,ceilPowerOfTwo:yg,floorPowerOfTwo:Na,setQuaternionFromProperEuler:vg,normalize:nf,denormalize:ef},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||a!==f||c!==d||h!==p){let m=a*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,l=Math.sin(l*y)/T,a=a*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+v*l}else{a=a*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+v*l;let y=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=y,c*=y,h*=y,u*=y}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=l*p+h*u+a*d-c*f,t[e+1]=a*p+h*f+c*u-l*d,t[e+2]=c*p+h*d+l*f-a*u,t[e+3]=h*p-l*u-a*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),d=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gh.copy(this).projectOnVector(t),this.sub(Gh)}reflect(t){return this.sub(Gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new lt,qf=new oi,Le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],T=s[4],_=s[7],E=s[2],w=s[5],x=s[8];return r[0]=o*v+l*y+a*E,r[3]=o*m+l*T+a*w,r[6]=o*g+l*_+a*x,r[1]=c*v+h*y+u*E,r[4]=c*m+h*T+u*w,r[7]=c*g+h*_+u*x,r[2]=f*v+d*y+p*E,r[5]=f*m+d*T+p*w,r[8]=f*g+d*_+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,d=c*r-o*a,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(l*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*a)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(n*a-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new Le,Yf=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let i={enabled:!0,workingColorSpace:Jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jo]:{primaries:t,whitePoint:n,transfer:Qo,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:en,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var Xe=bg();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=to("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sg=0,io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var Mg=0,Xh=new lt,Jn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ns,s=ns,r=yn,o=yr,l=$i,a=gi,c=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ps(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Hu;Jn.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],d=a[5],p=a[9],v=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,_=(d+1)/2,E=(g+1)/2,w=(h+f)/4,x=(u+v)/4,S=(p+m)/4;return T>_&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this.w=Be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this.w=Be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,d,p,v,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=l*h,v=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-l*a,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,d=a*u,p=c*h,v=c*u;e[0]=f+v*l,e[4]=p*l-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-p,e[6]=v+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,d=a*u,p=c*h,v=c*u;e[0]=f-v*l,e[4]=-o*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=o*h,e[9]=v-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=l*h,v=l*u;e[0]=a*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=a*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,d=o*c,p=l*a,v=l*c;e[0]=a*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*a,d=o*c,p=l*a,v=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wg,t,Eg)}lookAt(t,e,n){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Us.crossVectors(n,Mi),Us.lengthSq()===0&&(Math.abs(n.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Us.crossVectors(n,Mi)),Us.normalize(),Qa.crossVectors(Mi,Us),s[0]=Us.x,s[4]=Qa.x,s[8]=Mi.x,s[1]=Us.y,s[5]=Qa.y,s[9]=Mi.y,s[2]=Us.z,s[6]=Qa.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],_=n[11],E=n[15],w=s[0],x=s[4],S=s[8],$=s[12],b=s[1],A=s[5],D=s[9],C=s[13],P=s[2],B=s[6],V=s[10],F=s[14],H=s[3],I=s[7],W=s[11],rt=s[15];return r[0]=o*w+l*b+a*P+c*H,r[4]=o*x+l*A+a*B+c*I,r[8]=o*S+l*D+a*V+c*W,r[12]=o*$+l*C+a*F+c*rt,r[1]=h*w+u*b+f*P+d*H,r[5]=h*x+u*A+f*B+d*I,r[9]=h*S+u*D+f*V+d*W,r[13]=h*$+u*C+f*F+d*rt,r[2]=p*w+v*b+m*P+g*H,r[6]=p*x+v*A+m*B+g*I,r[10]=p*S+v*D+m*V+g*W,r[14]=p*$+v*C+m*F+g*rt,r[3]=y*w+T*b+_*P+E*H,r[7]=y*x+T*A+_*B+E*I,r[11]=y*S+T*D+_*V+E*W,r[15]=y*$+T*C+_*F+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=a*d-c*f,T=l*d-c*u,_=l*f-a*u,E=o*d-c*h,w=o*f-a*h,x=o*u-l*h;return e*(v*y-m*T+g*_)-n*(p*y-m*E+g*w)+s*(p*T-v*E+g*x)-r*(p*_-v*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*l-n*o,T=e*a-s*o,_=e*c-r*o,E=n*a-s*l,w=n*c-r*l,x=s*c-r*a,S=h*v-u*p,$=h*m-f*p,b=h*g-d*p,A=u*m-f*v,D=u*g-d*v,C=f*g-d*m,P=y*C-T*D+_*A+E*b-w*$+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(l*C-a*D+c*A)*B,t[1]=(s*D-n*C-r*A)*B,t[2]=(v*x-m*w+g*E)*B,t[3]=(f*w-u*x-d*E)*B,t[4]=(a*b-o*C-c*$)*B,t[5]=(e*C-s*b+r*$)*B,t[6]=(m*_-p*x-g*T)*B,t[7]=(h*x-f*_+d*T)*B,t[8]=(o*D-l*b+c*S)*B,t[9]=(n*b-e*D-r*S)*B,t[10]=(p*w-v*_+g*y)*B,t[11]=(u*_-h*w-d*y)*B,t[12]=(l*$-o*A-a*S)*B,t[13]=(e*A-n*$+s*S)*B,t[14]=(v*T-p*E-m*y)*B,t[15]=(h*E-u*T+f*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=l*u,y=a*c,T=a*h,_=a*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*E,s[1]=(d+_)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+T)*x,s[9]=(m-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),l=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bi.copy(this);let c=1/o,h=1/l,u=1/a;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Di,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(a)p=r/(o-r),v=o*r/(o-r);else if(l===Di)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===Qr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Di,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(a)p=1/(o-r),v=o/(o-r);else if(l===Di)p=-2/(o-r),v=-(o+r)/(o-r);else if(l===Qr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Dr=new lt,Bi=new De,wg=new lt(0,0,0),Eg=new lt(1,1,1),Us=new lt,Qa=new lt,Mi=new lt,Zf=new De,jf=new oi,Vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tg=0,Kf=new lt,Nr=new oi,gs=new De,tl=new lt,Oo=new lt,Ag=new lt,Rg=new oi,Jf=new lt(1,0,0),Qf=new lt(0,1,0),td=new lt(0,0,1),ed={type:"added"},Cg={type:"removed"},Ur={type:"childadded",child:null},qh={type:"childremoved",child:null},Yh=!0,$h=!0,En=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new lt,e=new Vi,n=new oi,s=new lt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Le}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(Qf,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,e){return Kf.copy(t).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(Qf,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Oo,tl,this.up):gs.lookAt(tl,Oo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(gs),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cg),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,Ag),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,Rg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=t}};En.DEFAULT_UP=new lt(0,1,0);var ve=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},or={h:0,s:0,l:0};function Zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xe.workingColorSpace){if(t=tf(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zh(o,r,t+1/3),this.g=Zh(o,r,t),this.b=Zh(o,r,t-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return Xe.workingToColorSpace(jn.copy(this),t),Math.round(Be(jn.r*255,0,255))*65536+Math.round(Be(jn.g*255,0,255))*256+Math.round(Be(jn.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(jn.copy(this),e);let n=jn.r,s=jn.g,r=jn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=pe){Xe.workingToColorSpace(jn.copy(this),t);let e=jn.r,n=jn.g,s=jn.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(or),zi.s===0&&(zi.h=or.h),or.s===0&&(or.h=zi.h);let n=$o(zi.h,or.h,e),s=$o(zi.s,or.s,e),r=$o(zi.l,or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new oe;oe.NAMES=pp;var ur=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new lt,xs=new lt,jh=new lt,_s=new lt,Or=new lt,Fr=new lt,nd=new lt,Kh=new lt,Jh=new lt,Qh=new lt,tu=new Je,eu=new Je,nu=new Je,oo=class i{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ki.subVectors(s,e),xs.subVectors(n,e),jh.subVectors(t,e);let o=ki.dot(ki),l=ki.dot(xs),a=ki.dot(jh),c=xs.dot(xs),h=xs.dot(jh),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*a-l*h)*f,p=(o*h-l*a)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,_s)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,_s.x),a.addScaledVector(o,_s.y),a.addScaledVector(l,_s.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,n),nu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),xs.subVectors(t,e),ki.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),ki.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Or.subVectors(s,n),Fr.subVectors(r,n),Kh.subVectors(t,n);let a=Or.dot(Kh),c=Fr.dot(Kh);if(a<=0&&c<=0)return e.copy(n);Jh.subVectors(t,s);let h=Or.dot(Jh),u=Fr.dot(Jh);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Or,o);Qh.subVectors(t,r);let d=Or.dot(Qh),p=Fr.dot(Qh);if(p>=0&&d<=p)return e.copy(r);let v=d*c-a*p;if(v<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Fr,l);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return nd.subVectors(r,s),l=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(nd,l);let g=1/(m+v+f);return o=v*g,l=f*g,e.copy(n).addScaledVector(Or,o).addScaledVector(Fr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fo),nl.subVectors(this.max,Fo),Br.subVectors(t.a,Fo),zr.subVectors(t.b,Fo),kr.subVectors(t.c,Fo),!iu(Ig,Br,zr,kr,nl)))return!1;Os.subVectors(zr,Br),Fs.subVectors(kr,zr),ar.subVectors(Br,kr);let e=[0,-Os.z,Os.y,0,-Fs.z,Fs.y,0,-ar.z,ar.y,Os.z,0,-Os.x,Fs.z,0,-Fs.x,ar.z,0,-ar.x,-Os.y,Os.x,0,-Fs.y,Fs.x,0,-ar.y,ar.x,0];return iu(e,Br,zr,kr,nl)?(il.crossVectors(Os,Fs),e=[il.x,il.y,il.z],iu(e,Br,zr,kr,nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Hi=new lt,el=new Ni,Br=new lt,zr=new lt,kr=new lt,Os=new lt,Fs=new lt,ar=new lt,Fo=new lt,nl=new lt,il=new lt,lr=new lt,Ig=[1,0,0,0,1,0,0,0,1];function iu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let l=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),a=t.dot(lr),c=e.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var An=new lt,sl=new Ft,Lg=0,pi=class extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var ao=class extends pi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lo=class extends pi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends pi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dg=new Ni,Bo=new lt,su=new lt,os=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bo.subVectors(t,this.center);let e=Bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bo.copy(t.center).add(su)),this.expandByPoint(Bo.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ng=0,Li=new De,ru=new En,Hr=new lt,wi=new Ni,zo=new Ni,ts=new lt,rl=new lt,ol=new lt,ze=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ig(t)?lo:ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,wi.min),ol.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(ol)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];zo.setFromBufferAttribute(l),this.morphTargetsRelative?(rl.addVectors(wi.min,zo.min),ol.addVectors(wi.max,zo.max),wi.expandByPoint(rl),wi.expandByPoint(ol)):(wi.expandByPoint(zo.min),wi.expandByPoint(zo.max))}wi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ts.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ts));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ts.fromBufferAttribute(l,c),a&&(Hr.fromBufferAttribute(t,c),ts.add(Hr)),s=Math.max(s,n.distanceToSquared(ts))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let $=0;$<n.count;$++)l[$]=new lt,a[$]=new lt;let h=new lt,u=new lt,f=new lt,d=new Ft,p=new Ft,v=new Ft,m=new lt,g=new lt;function y($,b,A){c[$]=c[b]=c[A]=1,h.fromBufferAttribute(n,$),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,$),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(D),l[$].add(m),l[b].add(m),l[A].add(m),a[$].add(g),a[b].add(g),a[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let $=0,b=T.length;$<b;++$){let A=T[$],D=A.start,C=A.count;for(let P=D,B=Math.min(t.count,D+C);P<B;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new lt,E=new lt,w=new lt,x=new lt;function S($){w.fromBufferAttribute(s,$),x.copy(w);let b=l[$];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,b);let D=E.dot(a[$])<0?-1:1;o.setXYZW($,_.x,_.y,_.z,D)}for(let $=0,b=n.count;$<b;++$)c[$]&&S($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new lt,r=new lt,o=new lt,l=new lt,a=new lt,c=new lt,h=new lt,u=new lt;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ts.fromBufferAttribute(t,e),ts.normalize(),t.setXYZ(e,ts.x,ts.y,ts.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),d=0,p=0;for(let v=0,m=a.length;v<m;v++){l.isInterleavedBufferAttribute?d=a[v]*l.data.stride+l.offset:d=a[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new pi(f,h,u)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function id(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var si=new lt,co=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ah(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.data.array)}},ou=new lt,Ug=new lt,Og=new Le,ri=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ou.subVectors(n,e).cross(Ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Og.getNormalMatrix(t),s=this.coplanarPoint(ou).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fg=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=bo,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Lu,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ho=class extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gr,ko=new lt,Vr=new lt,Wr=new lt,Xr=new Ft,Ho=new Ft,mp=new De,al=new lt,Go=new lt,ll=new lt,sd=new Ft,au=new Ft,rd=new Ft,ia=class extends En{constructor(t=new ho){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new na(e,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new co(n,3,0,!1)),Gr.setAttribute("uv",new co(n,2,3,!1))}this.geometry=Gr,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&we('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;cl(al.set(-.5,-.5,0),Wr,o,Vr,s,r),cl(Go.set(.5,-.5,0),Wr,o,Vr,s,r),cl(ll.set(.5,.5,0),Wr,o,Vr,s,r),sd.set(0,0),au.set(1,0),rd.set(1,1);let l=t.ray.intersectTriangle(al,Go,ll,!1,ko);if(l===null&&(cl(Go.set(-.5,.5,0),Wr,o,Vr,s,r),au.set(0,1),l=t.ray.intersectTriangle(al,ll,Go,!1,ko),l===null))return;let a=t.ray.origin.distanceTo(ko);a<t.near||a>t.far||e.push({distance:a,point:ko.clone(),uv:oo.getInterpolation(ko,al,Go,ll,sd,au,rd,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function cl(i,t,e,n,s,r){Xr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ho.x=r*Xr.x-s*Xr.y,Ho.y=s*Xr.x+r*Xr.y):Ho.copy(Xr),i.copy(t),i.x+=Ho.x,i.y+=Ho.y,i.applyMatrix4(mp)}var vs=new lt,lu=new lt,hl=new lt,ul=new lt,Ss=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lu.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),ul.copy(this.origin).sub(lu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hl),l=ul.dot(this.direction),a=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*a-l,f=o*l-a,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f<=-p?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-a),r),d=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lu).addScaledVector(hl,f),d}intersectSphere(t,e){if(t.radius<0)return null;vs.subVectors(t.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,_=Math.abs(a),E=Math.abs(c),w=Math.abs(h),x,S,$,b,A,D,C,P,B,V,F,H;if(_>=E&&_>=w?($=a,D=u,B=p,H=g,a>=0?(x=c,S=h,b=f,A=d,C=v,P=m,V=y,F=T):(x=h,S=c,b=d,A=f,C=m,P=v,V=T,F=y)):E>=w?($=c,D=f,B=v,H=y,c>=0?(x=h,S=a,b=d,A=u,C=m,P=p,V=T,F=g):(x=a,S=h,b=u,A=d,C=p,P=m,V=g,F=T)):($=h,D=d,B=m,H=T,h>=0?(x=a,S=c,b=u,A=f,C=p,P=v,V=g,F=y):(x=c,S=a,b=f,A=u,C=v,P=p,V=y,F=g)),$===0)return null;let I=x/$,W=S/$,rt=1/$,N=b-I*D,et=A-W*D,k=C-I*B,j=P-W*B,z=V-I*H,it=F-W*H,ot=z*j-it*k,pt=N*it-et*z,_t=k*et-j*N;if(s){if(ot<0||pt<0||_t<0)return null}else if((ot<0||pt<0||_t<0)&&(ot>0||pt>0||_t>0))return null;let vt=ot+pt+_t;if(vt===0)return null;let Rt=rt*(ot*D+pt*B+_t*H);return(vt>0?Rt<0:Rt>0)?null:this.at(Rt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new De,cr=new Ss,fl=new os,ad=new lt,dl=new lt,pl=new lt,ml=new lt,ld=new lt,cd=new lt,hd=new lt,gl=new Ft,xl=new Ft,_l=new Ft,cu=new Je,yl=new Je,ud=new lt,vl=new lt,He=class extends En{constructor(t=new ze,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){yl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(cu.fromBufferAttribute(o[c],e),l?yl.addScaledVector(cu,u):yl.addScaledVector(cu.sub(n),u))}n.add(yl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(fl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(fl,ad)===null||cr.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),cr.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=T;_<E;_+=3){let w=l.getX(_),x=l.getX(_+1),S=l.getX(_+2);s=bl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=l.getX(m),T=l.getX(m+1),_=l.getX(m+2);s=bl(this,o,t,n,c,h,u,y,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=T;_<E;_+=3){let w=_,x=_+1,S=_+2;s=bl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,T=m+1,_=m+2;s=bl(this,o,t,n,c,h,u,y,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bg(i,t,e,n,s,r,o,l){let a;if(t.side===Wn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Ys,l),a===null)return null;vl.copy(l),vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:i}}function bl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,dl),i.getVertexAttribute("position",a,pl),i.getVertexAttribute("position",c,ml);let h=Bg(i,t,e,n,dl,pl,ml,ud);if(h){let u=new lt;oo.getBarycoord(ud,dl,pl,ml,u),s&&(i.getVertexAttribute("uv",l,gl),i.getVertexAttribute("uv",a,xl),i.getVertexAttribute("uv",c,_l),h.uv=new Ft().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(_l,u.z)),r&&(i.getVertexAttribute("uv1",l,gl),i.getVertexAttribute("uv1",a,xl),i.getVertexAttribute("uv1",c,_l),h.uv1=new Ft().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(_l,u.z)),o&&(i.getVertexAttribute("normal",l,ld),i.getVertexAttribute("normal",a,cd),i.getVertexAttribute("normal",c,hd),h.normal=new lt().addScaledVector(ld,u.x).addScaledVector(cd,u.y).addScaledVector(hd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new lt,materialIndex:0};oo.getNormal(dl,pl,ml,f.normal),h.face=f,h.barycoord=u}return h}var ai=class extends Jn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=_n,h=_n,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=class extends pi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new De,fd=new De,Sl=[],dd=new Ni,zg=new De,Vo=new He,Wo=new os,Qn=class extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),dd.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Wo.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),fd.multiplyMatrices(n,qr),Vo.matrixWorld=fd,Vo.raycast(t,Sl);for(let o=0,l=Sl.length;o<l;o++){let a=Sl[o];a.instanceId=r,a.object=this,e.push(a)}Sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(s*this.count),s,this.count,Tc,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hr=new os,kg=new Ft(.5,.5),Ml=new lt,zs=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,g-p,E-y).normalize(),s[1].setComponents(c+o,d+h,g+p,E+y).normalize(),s[2].setComponents(c+l,d+u,g+v,E+T).normalize(),s[3].setComponents(c-l,d-u,g-v,E-T).normalize(),n)s[4].setComponents(a,f,m,_).normalize(),s[5].setComponents(c-a,d-f,g-m,E-_).normalize();else if(s[4].setComponents(c-a,d-f,g-m,E-_).normalize(),e===Di)s[5].setComponents(c+a,d+f,g+m,E+_).normalize();else if(e===Qr)s[5].setComponents(a,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=kg.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new De,Zl=class i{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fo=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jl=new lt,Kl=new lt,md=new De,Xo=new Ss,wl=new os,hu=new lt,gd=new lt,Jl=class extends En{constructor(t=new ze,e=new fo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)jl.fromBufferAttribute(e,s-1),Kl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=jl.distanceTo(Kl);t.setAttribute("lineDistance",new de(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;md.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(md);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),y=h.getX(v+1),T=El(this,t,Xo,a,g,y,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=El(this,t,Xo,a,v,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=El(this,t,Xo,a,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=El(this,t,Xo,a,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function El(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(jl.fromBufferAttribute(l,s),Kl.fromBufferAttribute(l,r),e.distanceSqToSegment(jl,Kl,hu,gd)>n)return;hu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hu);if(!(c<t.near||c>t.far))return{distance:c,point:gd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var xd=new lt,_d=new lt,sa=class extends Jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xd.fromBufferAttribute(e,s),_d.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xd.distanceTo(_d);t.setAttribute("lineDistance",new de(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ks=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yd=new De,yu=new Ss,Tl=new os,Al=new lt,fr=class extends En{constructor(t=new ze,e=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;yd.copy(s).invert(),yu.copy(t.ray).applyMatrix4(yd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Al.fromBufferAttribute(u,m),vd(Al,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Al.fromBufferAttribute(u,p),vd(Al,p,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function vd(i,t,e,n,s,r,o){let l=yu.distanceSqToPoint(i);if(l<e){let a=new lt;yu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ra=class extends Jn{constructor(t=[],e=Rs,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dn=class extends Jn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ms=class extends Jn{constructor(t,e,n=qi,s,r,o,l=_n,a=_n,c,h=rs,u=1){if(h!==rs&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends Ms{constructor(t,e=qi,n=Rs,s,r,o=_n,l=_n,a,c=rs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function p(v,m,g,y,T,_,E,w,x,S,$){let b=_/x,A=E/S,D=_/2,C=E/2,P=w/2,B=x+1,V=S+1,F=0,H=0,I=new lt;for(let W=0;W<V;W++){let rt=W*A-C;for(let N=0;N<B;N++){let et=N*b-D;I[v]=et*y,I[m]=rt*T,I[g]=P,c.push(I.x,I.y,I.z),I[v]=0,I[m]=0,I[g]=w>0?1:-1,h.push(I.x,I.y,I.z),u.push(N/x),u.push(1-W/S),F+=1}}for(let W=0;W<S;W++)for(let rt=0;rt<x;rt++){let N=f+rt+B*W,et=f+rt+B*(W+1),k=f+(rt+1)+B*(W+1),j=f+(rt+1)+B*W;a.push(N,et,j),a.push(et,k,j),H+=6}l.addGroup(d,H,$),d+=H,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dr=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,v=s+1,m=new lt,g=new lt;for(let y=0;y<=p;y++){let T=0,_=0,E=0,w=0;if(y<=n){let $=y/n,b=$*Math.PI/2;_=-h-t*Math.cos(b),E=t*Math.sin(b),w=-t*Math.cos(b),T=$*u}else if(y<=n+r){let $=(y-n)/r;_=-h+$*e,E=t,w=0,T=u+$*f}else{let $=(y-n-r)/n,b=$*Math.PI/2;_=h+t*Math.sin(b),E=t*Math.cos(b),w=t*Math.sin(b),T=u+f+$*u}let x=Math.max(0,Math.min(1,T/d)),S=0;y===0?S=-.5/s:y===p&&(S=.5/s);for(let $=0;$<=s;$++){let b=$/s,A=b*Math.PI*2,D=Math.sin(A),C=Math.cos(A);g.x=-E*C,g.y=_,g.z=E*D,l.push(g.x,g.y,g.z),m.set(-E*C,w,E*D),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+S,x)}if(y>0){let $=(y-1)*v;for(let b=0;b<s;b++){let A=$+b,D=$+b+1,C=y*v+b,P=y*v+b+1;o.push(A,D,C),o.push(D,P,C)}}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xi=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new lt,h=new Ft;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function y(){let _=new lt,E=new lt,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let $=[],b=S/r,A=b*(e-t)+t;for(let D=0;D<=s;D++){let C=D/s,P=C*a+l,B=Math.sin(P),V=Math.cos(P);E.x=A*B,E.y=-b*n+m,E.z=A*V,u.push(E.x,E.y,E.z),_.set(B,x,V).normalize(),f.push(_.x,_.y,_.z),d.push(C,1-b),$.push(p++)}v.push($)}for(let S=0;S<s;S++)for(let $=0;$<r;$++){let b=v[$][S],A=v[$+1][S],D=v[$+1][S+1],C=v[$][S+1];(t>0||$!==0)&&(h.push(b,A,C),w+=3),(e>0||$!==r-1)&&(h.push(A,D,C),w+=3)}c.addGroup(g,w,0),g+=w}function T(_){let E=p,w=new Ft,x=new lt,S=0,$=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let A=p;for(let D=0;D<=s;D++){let P=D/s*a+l,B=Math.cos(P),V=Math.sin(P);x.x=$*V,x.y=m*b,x.z=$*B,u.push(x.x,x.y,x.z),f.push(0,b,0),w.x=B*.5+.5,w.y=V*.5*b+.5,d.push(w.x,w.y),p++}for(let D=0;D<s;D++){let C=E+D,P=A+D;_===!0?h.push(P,P+1,C):h.push(P+1,P,C),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ws=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let T=new lt,_=new lt,E=new lt;for(let w=0;w<e.length;w+=3)d(e[w+0],T),d(e[w+1],_),d(e[w+2],E),a(T,_,E,y)}function a(y,T,_,E){let w=E+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let $=y.clone().lerp(_,S/w),b=T.clone().lerp(_,S/w),A=w-S;for(let D=0;D<=A;D++)D===0&&S===w?x[S][D]=$:x[S][D]=$.clone().lerp(b,D/A)}for(let S=0;S<w;S++)for(let $=0;$<2*(w-S)-1;$++){let b=Math.floor($/2);$%2===0?(f(x[S][b+1]),f(x[S+1][b]),f(x[S][b])):(f(x[S][b+1]),f(x[S+1][b+1]),f(x[S+1][b]))}}function c(y){let T=new lt;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(y),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let y=new lt;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(_,1-E)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let T=o[y+0],_=o[y+2],E=o[y+4],w=Math.max(T,_,E),x=Math.min(T,_,E);w>.9&&x<.1&&(T<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,T){let _=y*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function p(){let y=new lt,T=new lt,_=new lt,E=new lt,w=new Ft,x=new Ft,S=new Ft;for(let $=0,b=0;$<r.length;$+=9,b+=6){y.set(r[$+0],r[$+1],r[$+2]),T.set(r[$+3],r[$+4],r[$+5]),_.set(r[$+6],r[$+7],r[$+8]),w.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),E.copy(y).add(T).add(_).divideScalar(3);let A=m(E);v(w,b+0,y,A),v(x,b+2,T,A),v(S,b+4,_,A)}}function v(y,T,_,E){E<0&&y.x===1&&(o[T]=y.x-1),_.x===0&&_.z===0&&(o[T]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Ft:new lt);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new lt,s=[],r=[],o=[],l=new lt,a=new De;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new lt)}r[0]=new lt,o[0]=new lt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},po=class extends Ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends po{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,d=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,d*=h,s(o,l,f,d)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var bd=new lt,Sd=new lt,uu=new sf,fu=new sf,du=new sf,li=class extends Ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new lt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Sd.subVectors(s[0],s[1]).add(s[0]),c=Sd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),uu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),fu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),du.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),du.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(uu.calc(a),fu.calc(a),du.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Hg(i,t){let e=1-i;return e*e*t}function Gg(i,t){return 2*(1-i)*i*t}function Vg(i,t){return i*i*t}function Zo(i,t,e,n){return Hg(i,t)+Gg(i,e)+Vg(i,n)}function Wg(i,t){let e=1-i;return e*e*e*t}function Xg(i,t){let e=1-i;return 3*e*e*i*t}function qg(i,t){return 3*(1-i)*i*i*t}function Yg(i,t){return i*i*i*t}function jo(i,t,e,n,s){return Wg(i,t)+Xg(i,e)+qg(i,n)+Yg(i,s)}var ca=class extends Ti{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(jo(t,s.x,r.x,o.x,l.x),jo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends Ti{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(jo(t,s.x,r.x,o.x,l.x),jo(t,s.y,r.y,o.y,l.y),jo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Ti{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Es=class extends Ti{constructor(t=new lt,e=new lt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Ti{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Ti{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y),Zo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ts=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Md(l,a.x,c.x,h.x,u.x),Md(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:li,CubicBezierCurve:ca,CubicBezierCurve3:tc,EllipseCurve:po,LineCurve:ha,LineCurve3:Es,QuadraticBezierCurve:ua,QuadraticBezierCurve3:fa,SplineCurve:Ts}),nc=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sn=class extends nc{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new ca(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ts(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new po(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},be=class extends Sn{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sn().fromJSON(s))}return this}};function $g(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Qg(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<l&&(l=d),p<a&&(a=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return da(r,o,e,l,a,c,0),o}function gp(i,t,e,n,s){let r;if(s===hx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wd(o/n|0,i[o],i[o+1],r);return r&&mo(r,r.next)&&(ma(r),r=r.next),r}function pr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mo(e,e.next)||xn(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function da(i,t,e,n,s,r,o){if(!i)return;!o&&r&&sx(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?jg(i,n,s,r):Zg(i)){t.push(a.i,i.i,c.i),ma(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Kg(pr(i),t),da(i,t,e,n,s,r,2)):o===2&&Jg(i,t,e,n,s,r):da(pr(i),t,e,n,s,r,1);break}}}function Zg(i){let t=i.prev,e=i,n=i.next;if(xn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),d=Math.max(l,a,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&qo(s,l,r,a,o,c,p.x,p.y)&&xn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function jg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(l,a,c),p=Math.min(h,u,f),v=Math.max(l,a,c),m=Math.max(h,u,f),g=vu(d,p,t,e,n),y=vu(v,m,t,e,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=g&&_&&_.z<=y;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&qo(l,h,a,u,c,f,T.x,T.y)&&xn(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&qo(l,h,a,u,c,f,_.x,_.y)&&xn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&qo(l,h,a,u,c,f,T.x,T.y)&&xn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&qo(l,h,a,u,c,f,_.x,_.y)&&xn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Kg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mo(n,s)&&_p(n,e,e.next,s)&&pa(n,s)&&pa(s,n)&&(t.push(n.i,e.i,s.i),ma(e),ma(e.next),e=i=s),e=e.next}while(e!==i);return pr(e)}function Jg(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&ax(o,l)){let a=yp(o,l);o=pr(o,o.next),a=pr(a,a.next),da(o,t,e,n,s,r,0),da(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Qg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=gp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(ox(c))}s.sort(tx);for(let r=0;r<s.length;r++)e=ex(s[r],e);return e}function tx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ex(i,t){let e=nx(i,t);if(!e)return t;let n=yp(e,i);return pr(n,n.next),pr(e,e.next)}function nx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(mo(i,e))return e;do{if(mo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&xp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);pa(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ix(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function ix(i,t){return xn(i.prev,i,t.prev)<0&&xn(t.next,i,i.next)<0}function sx(i,t,e,n){let s=i;do s.z===0&&(s.z=vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rx(s)}function rx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ox(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function qo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&xp(i,t,e,n,s,r,o,l)}function ax(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lx(i,t)&&(pa(i,t)&&pa(t,i)&&cx(i,t)&&(xn(i.prev,i,t.prev)||xn(i,t.prev,t))||mo(i,t)&&xn(i.prev,i,i.next)>0&&xn(t.prev,t,t.next)>0)}function xn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mo(i,t){return i.x===t.x&&i.y===t.y}function _p(i,t,e,n){let s=Cl(xn(i,t,e)),r=Cl(xn(i,t,n)),o=Cl(xn(e,n,i)),l=Cl(xn(e,n,t));return!!(s!==r&&o!==l||s===0&&Rl(i,e,t)||r===0&&Rl(i,n,t)||o===0&&Rl(e,i,n)||l===0&&Rl(e,t,n))}function Rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Cl(i){return i>0?1:i<0?-1:0}function lx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_p(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pa(i,t){return xn(i.prev,i,i.next)<0?xn(i,t,i.next)>=0&&xn(i,i.prev,t)>=0:xn(i,t,i.prev)<0||xn(i,i.next,t)<0}function cx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yp(i,t){let e=bu(i.i,i.x,i.y),n=bu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=bu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Su=class{static triangulate(t,e,n=2){return $g(t,e,n)}},ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ed(t),Td(n,t);let o=t.length;e.forEach(Ed);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Td(n,e[a]);let l=Su.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Oe=class i extends ze{constructor(t=new be([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ux,T,_=!1,E,w,x,S;if(g){T=g.getSpacedPoints(h),_=!0,f=!1;let G=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,G),w=new lt,x=new lt,S=new lt}f||(m=0,d=0,p=0,v=0);let $=l.extractPoints(c),b=$.shape,A=$.holes;!ss.isClockWise(b)&&(b=b.reverse());for(let G=0,O=A.length;G<O;G++){let L=A[G];ss.isClockWise(L)&&(A[G]=L.reverse())}function C(G){let L=10000000000000001e-36,U=G[0];for(let Z=1;Z<=G.length;Z++){let Q=Z%G.length,tt=G[Q],mt=tt.x-U.x,Tt=tt.y-U.y,ft=mt*mt+Tt*Tt,Y=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(U.x),Math.abs(U.y)),qt=L*Y*Y;if(ft<=qt){G.splice(Q,1),Z--;continue}U=tt}}C(b),A.forEach(C);let P=A.length,B=b;for(let G=0;G<P;G++){let O=A[G];b=b.concat(O)}function V(G,O,L){return O||we("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(O,L)}let F=b.length;function H(G,O,L){let U,Z,Q,tt=G.x-O.x,mt=G.y-O.y,Tt=L.x-G.x,ft=L.y-G.y,Y=tt*tt+mt*mt,qt=tt*ft-mt*Tt;if(Math.abs(qt)>Number.EPSILON){let Vt=Math.sqrt(Y),Xt=Math.sqrt(Tt*Tt+ft*ft),kt=O.x-mt/Vt,ie=O.y+tt/Vt,Kt=L.x-ft/Xt,he=L.y+Tt/Xt,R=((Kt-kt)*ft-(he-ie)*Tt)/(tt*ft-mt*Tt);U=kt+tt*R-G.x,Z=ie+mt*R-G.y;let M=U*U+Z*Z;if(M<=2)return new Ft(U,Z);Q=Math.sqrt(M/2)}else{let Vt=!1;tt>Number.EPSILON?Tt>Number.EPSILON&&(Vt=!0):tt<-Number.EPSILON?Tt<-Number.EPSILON&&(Vt=!0):Math.sign(mt)===Math.sign(ft)&&(Vt=!0),Vt?(U=-mt,Z=tt,Q=Math.sqrt(Y)):(U=tt,Z=mt,Q=Math.sqrt(Y/2))}return new Ft(U/Q,Z/Q)}let I=[];for(let G=0,O=B.length,L=O-1,U=G+1;G<O;G++,L++,U++)L===O&&(L=0),U===O&&(U=0),I[G]=H(B[G],B[L],B[U]);let W=[],rt,N=I.concat();for(let G=0,O=P;G<O;G++){let L=A[G];rt=[];for(let U=0,Z=L.length,Q=Z-1,tt=U+1;U<Z;U++,Q++,tt++)Q===Z&&(Q=0),tt===Z&&(tt=0),rt[U]=H(L[U],L[Q],L[tt]);W.push(rt),N=N.concat(rt)}let et;if(m===0)et=ss.triangulateShape(B,A);else{let G=[],O=[];for(let L=0;L<m;L++){let U=L/m,Z=d*Math.cos(U*Math.PI/2),Q=p*Math.sin(U*Math.PI/2)+v;for(let tt=0,mt=B.length;tt<mt;tt++){let Tt=V(B[tt],I[tt],Q);pt(Tt.x,Tt.y,-Z),U===0&&G.push(Tt)}for(let tt=0,mt=P;tt<mt;tt++){let Tt=A[tt];rt=W[tt];let ft=[];for(let Y=0,qt=Tt.length;Y<qt;Y++){let Vt=V(Tt[Y],rt[Y],Q);pt(Vt.x,Vt.y,-Z),U===0&&ft.push(Vt)}U===0&&O.push(ft)}}et=ss.triangulateShape(G,O)}let k=et.length,j=p+v;for(let G=0;G<F;G++){let O=f?V(b[G],N[G],j):b[G];_?(x.copy(E.normals[0]).multiplyScalar(O.x),w.copy(E.binormals[0]).multiplyScalar(O.y),S.copy(T[0]).add(x).add(w),pt(S.x,S.y,S.z)):pt(O.x,O.y,0)}for(let G=1;G<=h;G++)for(let O=0;O<F;O++){let L=f?V(b[O],N[O],j):b[O];_?(x.copy(E.normals[G]).multiplyScalar(L.x),w.copy(E.binormals[G]).multiplyScalar(L.y),S.copy(T[G]).add(x).add(w),pt(S.x,S.y,S.z)):pt(L.x,L.y,u/h*G)}for(let G=m-1;G>=0;G--){let O=G/m,L=d*Math.cos(O*Math.PI/2),U=p*Math.sin(O*Math.PI/2)+v;for(let Z=0,Q=B.length;Z<Q;Z++){let tt=V(B[Z],I[Z],U);pt(tt.x,tt.y,u+L)}for(let Z=0,Q=A.length;Z<Q;Z++){let tt=A[Z];rt=W[Z];for(let mt=0,Tt=tt.length;mt<Tt;mt++){let ft=V(tt[mt],rt[mt],U);_?pt(ft.x,ft.y+T[h-1].y,T[h-1].x+L):pt(ft.x,ft.y,u+L)}}}z(),it();function z(){let G=s.length/3;if(f){let O=0,L=F*O;for(let U=0;U<k;U++){let Z=et[U];_t(Z[2]+L,Z[1]+L,Z[0]+L)}O=h+m*2,L=F*O;for(let U=0;U<k;U++){let Z=et[U];_t(Z[0]+L,Z[1]+L,Z[2]+L)}}else{for(let O=0;O<k;O++){let L=et[O];_t(L[2],L[1],L[0])}for(let O=0;O<k;O++){let L=et[O];_t(L[0]+F*h,L[1]+F*h,L[2]+F*h)}}n.addGroup(G,s.length/3-G,0)}function it(){let G=s.length/3,O=0;ot(B,O),O+=B.length;for(let L=0,U=A.length;L<U;L++){let Z=A[L];ot(Z,O),O+=Z.length}n.addGroup(G,s.length/3-G,1)}function ot(G,O){let L=G.length;for(;--L>=0;){let U=L,Z=L-1;Z<0&&(Z=G.length-1);for(let Q=0,tt=h+m*2;Q<tt;Q++){let mt=F*Q,Tt=F*(Q+1),ft=O+U+mt,Y=O+Z+mt,qt=O+Z+Tt,Vt=O+U+Tt;vt(ft,Y,qt,Vt)}}}function pt(G,O,L){a.push(G),a.push(O),a.push(L)}function _t(G,O,L){Rt(G),Rt(O),Rt(L);let U=s.length/3,Z=y.generateTopUV(n,s,U-3,U-2,U-1);ht(Z[0]),ht(Z[1]),ht(Z[2])}function vt(G,O,L,U){Rt(G),Rt(O),Rt(U),Rt(O),Rt(L),Rt(U);let Z=s.length/3,Q=y.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);ht(Q[0]),ht(Q[1]),ht(Q[3]),ht(Q[1]),ht(Q[2]),ht(Q[3])}function Rt(G){s.push(a[G*3+0]),s.push(a[G*3+1]),s.push(a[G*3+2])}function ht(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ec[s.type]().fromJSON(s)),new i(n,t.options)}},ux={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ft(r,o),new Ft(l,a),new Ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Ft(o,1-a),new Ft(c,1-u),new Ft(f,1-p),new Ft(v,1-g)]:[new Ft(l,1-a),new Ft(h,1-u),new Ft(d,1-p),new Ft(m,1-g)]}};function fx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class i extends la{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},As=class i extends ze{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new lt,f=new Ft,d=new lt,p=new lt,v=new lt,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),a.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),a.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let T=n+y*h*s,_=Math.sin(T),E=Math.cos(T);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*_,S=a[3*w+1],$=a[3*w+0]*E;c.push(x,S,$)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let _=T+y*t.length,E=_,w=_+t.length,x=_+t.length+1,S=_+1;r.push(E,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(l,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ga=class i extends la{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ge=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let T=0;T<c;T++){let _=T*u-r;p.push(_,-y,0),v.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let T=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),w=y+1+c*g;d.push(T,_,w),d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class i extends ze{constructor(t=new be([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ss.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];ss.isClockWise(y)===!0&&(p[m]=y.reverse())}let v=ss.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],T=y[0]+u,_=y[1]+u,E=y[2]+u;n.push(T,_,E),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return dx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function dx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ae=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new lt,f=new lt,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,_=o+T*l,E=t*Math.cos(_),w=Math.sqrt(t*t-E*E),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let $=S/e,b=s+$*r;u.x=-w*Math.cos(b),u.y=E,u.z=w*Math.sin(b),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push($+x,1-T),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=h[g][y+1],_=h[g][y],E=h[g+1][y],w=h[g+1][y+1];(g!==0||o>0)&&d.push(T,_,w),(g!==n-1||a<Math.PI)&&d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new lt,d=new lt,p=new lt;for(let v=0;v<=n;v++){let m=o+v/n*l;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,_=(s+1)*v+m;a.push(g,y,_),a.push(y,T,_)}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Gn=class i extends ze{constructor(t=new fa(new lt(-1,-1,0),new lt(-1,1,0),new lt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new lt,a=new lt,c=new Ft,h=new lt,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function v(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),y(),g()}function m(T){h=t.getPointAt(T/e,h);let _=o.normals[T],E=o.binormals[T];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),$=-Math.cos(x);a.x=$*_.x+S*E.x,a.y=$*_.y+S*E.y,a.z=$*_.z+S*E.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=e;T++)for(let _=1;_<=s;_++){let E=(s+1)*(T-1)+(_-1),w=(s+1)*T+(_-1),x=(s+1)*T+_,S=(s+1)*(T-1)+_;p.push(E,w,S),p.push(w,x,S)}}function y(){for(let T=0;T<=e;T++)for(let _=0;_<=s;_++)c.x=T/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ec[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ad(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ti(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function px(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var vp={clone:br,merge:ti},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ic=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sc=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case xu:r=t,l=2*e-n;break;case _u:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case xu:o=t,a=2*n-e;break;case _u:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,_=d*m-d*v;for(let E=0;E!==l;++E)r[E]=g*o[h+E]+y*o[c+E]+T*o[a+E]+_*o[u+E];return r}},ac=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},lc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cc=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==l;++m)r[m]=o[c+m]*v+o[a+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let v=o[c+p],m=o[a+p],g=d*f+p*2,y=u[g],T=u[g+1],_=t*f+p*2,E=h[_],w=h[_+1],x=_x(n,e,y,E,s);r[p]=bp(x,v,T,w,m)}return r}};function bp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _x(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=bp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=xx(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Pl(t.settings)&&(n.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Xl:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break;case mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Pl(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Pl(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(we("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(we("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){we("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){we("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&rg(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){we("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Xl;var Gs=class extends Ai{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ko;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="number";var fc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)oi.slerpFlat(r,0,o,c-l,o,c,a);return r}},xa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends Ai{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ko;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="vector";var Ol={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Pd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Pd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var pc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sp=new pc,go=class{constructor(t){this.manager=t!==void 0?t:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=new WeakMap,mc=class extends go{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ol.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=$r.get(o);u===void 0&&(u=[],$r.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=to("img");function a(){h(),e&&e(this);let u=$r.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}$r.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ol.remove(`image:${t}`);let f=$r.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}$r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ol.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var _a=class extends go{constructor(t){super(t)}load(t,e,n,s){let r=new Jn,o=new mc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},xo=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ya=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pu=new De,Id=new lt,Ld=new lt,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Il=new lt,Ll=new oi,es=new lt,ba=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Il,Ll,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,es.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Il,Ll,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,es.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bs=new lt,Dd=new Ft,Nd=new Ft,Kn=class extends ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Nd),e.subVectors(Nd,Dd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mu=class extends va{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}},Sa=class extends xo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ma=class extends ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends va{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=-90,jr=1,yo=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(Zr,jr,t,e);s.layers=this.layers,this.add(s);let r=new Kn(Zr,jr,t,e);r.layers=this.layers,this.add(r);let o=new Kn(Zr,jr,t,e);o.layers=this.layers,this.add(o);let l=new Kn(Zr,jr,t,e);l.layers=this.layers,this.add(l);let a=new Kn(Zr,jr,t,e);a.layers=this.layers,this.add(a);let c=new Kn(Zr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gc=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var of="\\[\\]\\.:\\/",yx=new RegExp("["+of+"]","g"),af="[^"+of+"]",vx="[^"+of.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",af),Sx=/(WCOD+)?/.source.replace("WCOD",vx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),Ex=new RegExp("^"+bx+Sx+Mx+wx+"$"),Tx=["material","materials","bones","map"],Dl=["__proto__","constructor","prototype"],Eu=class{constructor(t,e,n){let s=n||pn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(t){let e=Ex.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dl.includes(n)||Dl.includes(e.objectIndex)||Dl.includes(s)||Dl.includes(r)){we("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){we("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){we("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){we("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){we("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){we("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;we("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){we("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=Eu;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O2=new Float32Array(1);var Ud=new De,wa=class{constructor(t,e,n=0,s=1/0){this.ray=new Ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):we("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ud),this}intersectObject(t,e=!0,n=[]){return Tu(t,this,n,e),n.sort(Od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tu(t[s],this,n,e);return n.sort(Od),n}};function Od(i,t){return i.distance-t.distance}function Tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Tu(r[o],t,e,!0)}}var Ws=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Au=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Ea=class extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function lf(i,t,e,n){let s=Ax(n);switch(e){case Yu:return i*t;case Tc:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Zs:return i*t*2/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case $u:return i*t*3/s.components*s.byteLength;case $i:return i*t*4/s.components*s.byteLength;case Cc:return i*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Dc:return Math.max(i,16)*Math.max(t,8)/4;case Pc:case Lc:return Math.max(i,8)*Math.max(t,8)/2;case Nc:case Uc:case Fc:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:case La:case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case th:case eh:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ih:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ax(i){switch(i){case gi:case Vu:return{byteLength:1,components:1};case So:case Wu:case Yi:return{byteLength:2,components:1};case wc:case Ec:return{byteLength:2,components:4};case qi:case Mc:case ci:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lx(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var Dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,Ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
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
#endif`,kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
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
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qx=`#ifdef USE_IRIDESCENCE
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
#endif`,Yx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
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
}`,v1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w1=`#ifdef USE_ANISOTROPY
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
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C1=`PhysicalMaterial material;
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
#endif`,P1=`uniform sampler2D dfgLUT;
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
}`,I1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`#if defined( USE_POINTS_UV )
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
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x_=`float getShadowMask() {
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform float backgroundBlurriness;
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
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
}`,z_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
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
}`,j_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define NORMAL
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
}`,ty=`#define PHONG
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
}`,ey=`#define PHONG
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
}`,ny=`#define STANDARD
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
}`,iy=`#define STANDARD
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
}`,sy=`#define TOON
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
}`,ry=`#define TOON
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
}`,oy=`uniform float size;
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 color;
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
}`,hy=`uniform float rotation;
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
}`,uy=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Dx,alphahash_pars_fragment:Nx,alphamap_fragment:Ux,alphamap_pars_fragment:Ox,alphatest_fragment:Fx,alphatest_pars_fragment:Bx,aomap_fragment:zx,aomap_pars_fragment:kx,batching_pars_vertex:Hx,batching_vertex:Gx,begin_vertex:Vx,beginnormal_vertex:Wx,bsdfs:Xx,iridescence_fragment:qx,bumpmap_pars_fragment:Yx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:jx,clipping_planes_vertex:Kx,color_fragment:Jx,color_pars_fragment:Qx,color_pars_vertex:t1,color_vertex:e1,common:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:s1,displacementmap_vertex:r1,emissivemap_fragment:o1,emissivemap_pars_fragment:a1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:h1,envmap_common_pars_fragment:u1,envmap_pars_fragment:f1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:w1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:_1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:v1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:S1,lights_pars_begin:M1,lights_toon_fragment:E1,lights_toon_pars_fragment:T1,lights_phong_fragment:A1,lights_phong_pars_fragment:R1,lights_physical_fragment:C1,lights_physical_pars_fragment:P1,lights_fragment_begin:I1,lights_fragment_maps:L1,lights_fragment_end:D1,lightprobes_pars_fragment:N1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:B1,map_fragment:z1,map_pars_fragment:k1,map_particle_fragment:H1,map_particle_pars_fragment:G1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:W1,morphinstance_vertex:X1,morphcolor_vertex:q1,morphnormal_vertex:Y1,morphtarget_pars_vertex:$1,morphtarget_vertex:Z1,normal_fragment_begin:j1,normal_fragment_maps:K1,normal_pars_fragment:J1,normal_pars_vertex:Q1,normal_vertex:t_,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:o_,packing:a_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:x_,skinbase_vertex:__,skinning_pars_vertex:y_,skinning_vertex:v_,skinnormal_vertex:b_,specularmap_fragment:S_,specularmap_pars_fragment:M_,tonemapping_fragment:w_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:A_,uv_pars_fragment:R_,uv_pars_vertex:C_,uv_vertex:P_,worldpos_vertex:I_,background_vert:L_,background_frag:D_,backgroundCube_vert:N_,backgroundCube_frag:U_,cube_vert:O_,cube_frag:F_,depth_vert:B_,depth_frag:z_,distance_vert:k_,distance_frag:H_,equirect_vert:G_,equirect_frag:V_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:q_,meshbasic_frag:Y_,meshlambert_vert:$_,meshlambert_frag:Z_,meshmatcap_vert:j_,meshmatcap_frag:K_,meshnormal_vert:J_,meshnormal_frag:Q_,meshphong_vert:ty,meshphong_frag:ey,meshphysical_vert:ny,meshphysical_frag:iy,meshtoon_vert:sy,meshtoon_frag:ry,points_vert:oy,points_frag:ay,shadow_vert:ly,shadow_frag:cy,sprite_vert:hy,sprite_frag:uy},Fa=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:xr});r.uniforms.tEquirect.value=e;let o=new He(s,r),l=e.minFilter;return e.minFilter===yr&&(e.minFilter=yn),new yo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yo(1,10,null),this._boxMesh=new He(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Rs||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uh(i,t,e){return new Fa(i,{minFilter:yr,generateMipmaps:t,type:Yi,colorSpace:Jo,depthBuffer:e})}function wo(i,t,e){return new mi({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:Wn,blending:xr,depthTest:!1,depthWrite:!1})}function Mp(i){return wo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(i){return wo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fy=256,Ep=256,dy=512,uf=class{constructor(t){this._cubeMapGenerator=new hh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Na(6/r),16),fy),l=Math.min(2*o,Ep),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=uh(o,!1,!1),n.texture.minFilter=yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=py());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===$s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Na(s),Ep),dy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function py(){return wo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ce={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},us={basic:{uniforms:ti([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:ti([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:ti([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:ti([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:ti([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new oe(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:ti([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:ti([ce.points,ce.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:ti([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:ti([ce.common,ce.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:ti([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:ti([ce.sprite,ce.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:ti([ce.common,ce.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:ti([ce.lights,ce.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};us.physical={uniforms:ti([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var lh={r:0,b:0,g:0},my=new De,Xp=new Le;Xp.set(-1,0,0,0,1,0,0,0,1);function gy(i,t,e,n,s,r){let o=new oe(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Rs||x===$s||x===Ta||x===Aa)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){let w=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let $=w.image;if(!($&&(w.isCubeTexture===!0?$.length===6&&$.includes(void 0)===!1:$.height>0)))return null;p===null&&(p=new uf(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let w=!1,x=v(E);x===null?T(o,l):x&&x.isColor&&(T(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new He(new Ne(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:br(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,$,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xp),c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new He(new Ge(2,2),new mi({name:"BackgroundMaterial",uniforms:br(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function T(E,w){E.getRGB(lh,rf(i)),e.buffers.color.setClear(lh.r,lh.g,lh.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,T(o,l)},render:g,addToRenderList:y,dispose:_}}function xy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(A,D,C,P,B){let V=!1,F=u(A,P,C,D);r!==F&&(r=F,c(r.object)),V=d(A,P,C,B),V&&p(A,P,C,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(A,D,C,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function a(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,D,C,P){let B=P.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let F=A.isInstancedMesh===!0?A.id:0,H=V[F];H===void 0&&(H={},V[F]=H);let I=H[C.id];I===void 0&&(I={},H[C.id]=I);let W=I[B];return W===void 0&&(W=f(a()),I[B]=W),W}function f(A){let D=[],C=[],P=[];for(let B=0;B<e;B++)D[B]=0,C[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,D,C,P){let B=r.attributes,V=D.attributes,F=0,H=C.getAttributes();for(let I in H)if(H[I].location>=0){let rt=B[I],N=V[I];if(N===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(N=A.instanceColor)),rt===void 0||rt.attribute!==N||N&&rt.data!==N.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function p(A,D,C,P){let B={},V=D.attributes,F=0,H=C.getAttributes();for(let I in H)if(H[I].location>=0){let rt=V[I];rt===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(rt=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(rt=A.instanceColor));let N={};N.attribute=rt,rt&&rt.data&&(N.data=rt.data),B[I]=N,F++}r.attributes=B,r.attributesNum=F,r.index=P}function v(){let A=r.newAttributes;for(let D=0,C=A.length;D<C;D++)A[D]=0}function m(A){g(A,0)}function g(A,D){let C=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;C[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),B[A]!==D&&(i.vertexAttribDivisor(A,D),B[A]=D)}function y(){let A=r.newAttributes,D=r.enabledAttributes;for(let C=0,P=D.length;C<P;C++)D[C]!==A[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function T(A,D,C,P,B,V,F){F===!0?i.vertexAttribIPointer(A,D,C,B,V):i.vertexAttribPointer(A,D,C,P,B,V)}function _(A,D,C,P){v();let B=P.attributes,V=C.getAttributes(),F=D.defaultAttributeValues;for(let H in V){let I=V[H];if(I.location>=0){let W=B[H];if(W===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let rt=W.normalized,N=W.itemSize,et=t.get(W);if(et===void 0)continue;let k=et.buffer,j=et.type,z=et.bytesPerElement,it=j===i.INT||j===i.UNSIGNED_INT||W.gpuType===Mc;if(W.isInterleavedBufferAttribute){let ot=W.data,pt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,_t=W.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let vt=0;vt<I.locationSize;vt++)g(I.location+vt,ot.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let vt=0;vt<I.locationSize;vt++)m(I.location+vt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let vt=0;vt<I.locationSize;vt++)T(I.location+vt,N/I.locationSize,j,rt,pt*z,(_t+N/I.locationSize*vt)*z,it)}else{if(W.isInstancedBufferAttribute){for(let ot=0;ot<I.locationSize;ot++)g(I.location+ot,W.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ot=0;ot<I.locationSize;ot++)m(I.location+ot);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ot=0;ot<I.locationSize;ot++)T(I.location+ot,N/I.locationSize,j,rt,N*z,N/I.locationSize*ot*z,it)}}else if(F!==void 0){let rt=F[H];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(I.location,rt);break;case 3:i.vertexAttrib3fv(I.location,rt);break;case 4:i.vertexAttrib4fv(I.location,rt);break;default:i.vertexAttrib1fv(I.location,rt)}}}}y()}function E(){$();for(let A in n){let D=n[A];for(let C in D){let P=D[C];for(let B in P){let V=P[B];for(let F in V)h(V[F].object),delete V[F];delete P[B]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let D=n[A.id];for(let C in D){let P=D[C];for(let B in P){let V=P[B];for(let F in V)h(V[F].object),delete V[F];delete P[B]}}delete n[A.id]}function x(A){for(let D in n){let C=n[D];for(let P in C){let B=C[P];if(B[A.id]===void 0)continue;let V=B[A.id];for(let F in V)h(V[F].object),delete V[F];delete B[A.id]}}}function S(A){for(let D in n){let C=n[D],P=A.isInstancedMesh===!0?A.id:0,B=C[P];if(B!==void 0){for(let V in B){let F=B[V];for(let H in F)h(F[H].object),delete F[H];delete B[V]}delete C[P],Object.keys(C).length===0&&delete n[D]}}}function $(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:$,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function _y(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function yy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==$i&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==gi&&x!==ci&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:_,maxSamples:E,samples:w}}function vy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ri,l=new Le,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,T=y*4,_=g.clippingState||null;a.value=_,_=h(p,f,T,d);for(let E=0;E!==T;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=a.value,p!==!0||m===null){let g=d+v*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,_=d;T!==v;++T,_+=4)o.copy(u[T]).applyMatrix4(y,l),o.normal.toArray(m,_),m[_+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Tp=256,by=3,Sy=20,qp=256,Yp=16,My=3,wy=new lt,Ey=new oe,fh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=wy}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,d=a.autoClearDepth,p=a.autoClearStencil,v=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,v===null&&(t.background=a.getClearColor(Ey));let m=new yo(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,Na(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===$s?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uh(t,!1,!1),n=Math.log2(t)-by;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ty(),this._integrationMaterial=Ay());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-My)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(qp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ry());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ty(){return wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Ay(){return wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yp}},`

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
	`)}function Ry(){return wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sy}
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
	`)}function Cy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ta||d===Aa)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Fa(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),l(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ta||d===Aa,v=d===Rs||d===$s;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new fh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&a(y)?(n===null&&(n=new fh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===Ta?f.mapping=Rs:d===Aa&&(f.mapping=$s),f}function a(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Py(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&is("WebGLRenderer: "+n+" extension not supported."),s}}}function Iy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function l(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,T=m.count>=65535?lo:ao,_=new T(Math.ceil(y/3)*6,1),E=_.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,$=0;S<y;S+=3){let b=x[S+0],A=x[S+1],D=x[S+2];E[$++]=b,E[$++]=A,E[$++]=A,E[$++]=D,E[$++]=D,E[$++]=b}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let $=x+0,b=x+1,A=x+2;E[S++]=$,E[S++]=b,E[S++]=b,E[S++]=A,E[S++]=A,E[S++]=$}}_.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&a(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ly(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function Dy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:we("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ny(i,t,e){let n=new WeakMap,s=new Je;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let $=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",$)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let _=l.attributes.position.count*T,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*u),x=new ea(w,_,E,u);x.type=ci,x.needsUpdate=!0;let S=T*4;for(let b=0;b<u;b++){let A=m[b],D=g[b],C=y[b],P=_*E*4*b;for(let B=0;B<A.count;B++){let V=B*S;d===!0&&(s.fromBufferAttribute(A,B),w[P+V+0]=s.x,w[P+V+1]=s.y,w[P+V+2]=s.z,w[P+V+3]=0),p===!0&&(s.fromBufferAttribute(D,B),w[P+V+4]=s.x,w[P+V+5]=s.y,w[P+V+6]=s.z,w[P+V+7]=0),v===!0&&(s.fromBufferAttribute(C,B),w[P+V+8]=s.x,w[P+V+9]=s.y,w[P+V+10]=s.z,w[P+V+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ft(_,E)},n.set(l,f),l.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Uy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Oy={[Nu]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function Fy(i,t,e,n,s,r){let o=new Ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new ze;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let u=new ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new He(h,u),d=new Ma(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,T=[],_=!1,E=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let S=0;S<T.length;S++){let $=T[S];$.setSize&&$.setSize(w,x)}},this.setEffects=function(w){T=w,_=T.length>0&&T[0].isRenderPass===!0;let x=o.width,S=o.height;T.length>0&&l===null&&(l=new Ei(x,S,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),a=new Ei(x,S,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let $=s===!0&&T.some(b=>b.needsDepthTexture===!0);$!==(o.depthTexture!==null)&&($===!0&&c===null&&(c=new Ms(x,S),r===!0&&(c.format=cs,c.type=vr)),o.dispose(),o.depthTexture=$?c:null,o.resolveDepthBuffer=$,o.storeMultisampledDepthBuffer=$);for(let b=0;b<T.length;b++){let A=T[b];A.setSize&&A.setSize(x,S),$&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===ls&&T.length===0)return!1;if(y=x,x!==null){let S=x.width,$=x.height;(o.width!==S||o.height!==$)&&this.setSize(S,$)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ls,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let $=o,b=l;for(let A=0;A<T.length;A++){let D=T[A];D.enabled!==!1&&(D.render(w,b,$,S),D.needsSwap!==!1&&($=b,b=b===l?a:l))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,u.defines={},Xe.getTransfer(p)===en&&(u.defines.SRGB_TRANSFER="");let A=Oy[v];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=$.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var $p=new Jn,Zp=new Ms(1,1),jp=new oa(1),Kp=new ea,Jp=new $l,Qp=new ra,Ap=[],Rp=[],Cp=new Float32Array(16),Pp=new Float32Array(9),Ip=new Float32Array(4);function Eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ap[s];if(r===void 0&&(r=new Float32Array(s),Ap[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ph(i,t){let e=Rp[t];e===void 0&&(e=new Int32Array(t),Rp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Nn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function Gy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),Un(e,n)}}function Vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),Un(e,n)}}function Wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),Un(e,n)}}function Xy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function Zy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function mh(i){return i.version===0&&(i.compareFunction=Ku,i.needsUpdate=!0),i}function Qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mh(Zp):r=$p,e.setTexture2D(t||r,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jp,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mh(jp):r=Qp,e.setTextureCube(t||r,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kp,s)}function iv(i){switch(i){case 5126:return By;case 35664:return zy;case 35665:return ky;case 35666:return Hy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return $y;case 5125:return Zy;case 36294:return jy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(i,t){i.uniform1fv(this.addr,t)}function rv(i,t){let e=Eo(t,this.size,2);i.uniform2fv(this.addr,e)}function ov(i,t){let e=Eo(t,this.size,3);i.uniform3fv(this.addr,e)}function av(i,t){let e=Eo(t,this.size,4);i.uniform4fv(this.addr,e)}function lv(i,t){let e=Eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cv(i,t){let e=Eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hv(i,t){let e=Eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uv(i,t){i.uniform1iv(this.addr,t)}function fv(i,t){i.uniform2iv(this.addr,t)}function dv(i,t){i.uniform3iv(this.addr,t)}function pv(i,t){i.uniform4iv(this.addr,t)}function mv(i,t){i.uniform1uiv(this.addr,t)}function gv(i,t){i.uniform2uiv(this.addr,t)}function xv(i,t){i.uniform3uiv(this.addr,t)}function _v(i,t){i.uniform4uiv(this.addr,t)}function yv(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=mh(Zp):o=$p;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function vv(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jp,r[o])}function bv(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=mh(jp):o=Qp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Sv(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kp,r[o])}function Mv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}var ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iv(e.type)}},df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}},pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function Lp(i,t){i.seq.push(t),i.map[t.id]=t}function wv(i,t,e){let n=i.name,s=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),o=cf.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Lp(e,c===void 0?new ff(l,i,t):new df(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new pf(l),Lp(e,u)),e=u}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);wv(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ev=37297,Tv=0;function Av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Np=new Le;function Rv(i){Xe._getMatrix(Np,Xe.workingColorSpace,i);let t=`mat3( ${Np.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Qo:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Av(i.getShaderSource(t),l)}else return r}function Cv(i,t){let e=Rv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[Nu]:"Linear",[Uu]:"Reinhard",[Ou]:"Cineon",[Fu]:"ACESFilmic",[zu]:"AgX",[ku]:"Neutral",[Bu]:"Custom"};function Iv(i,t){let e=Pv[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new lt;function Lv(){Xe.getLuminanceCoefficients(ch);let i=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Nv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Oa(i){return i!==""}function Op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(Ov,Fv)}function Fv(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mf(e)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(i){return i.replace(Bv,zv)}function zv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kv={[gr]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};function Hv(i){return kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gv={[$s]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[Du]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function Xv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[i.combine]||"ENVMAP_BLENDING_NONE"}function qv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Hv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vv(e),u=Xv(e),f=Dv(e),d=Nv(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(v=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?Pe.tonemapping_pars_fragment:"",e.toneMapping!==ls?Iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),o=mf(o),o=Op(o,e),o=Fp(o,e),l=mf(l),l=Op(l,e),l=Fp(l,e),o=Bp(o),l=Bp(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,T=g+m+l,_=Dp(s,s.VERTEX_SHADER,y),E=Dp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,_),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(_)||"",C=s.getShaderInfoLog(E)||"",P=A.trim(),B=D.trim(),V=C.trim(),F=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,E);else{let I=Up(s,_,"vertex"),W=Up(s,E,"fragment");we("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+I+`
`+W)}else P!==""?Ee("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(H=!1);H&&(b.diagnostics={runnable:F,programLog:P,vertexShader:{log:B,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(E),x=new Mo(s,p),S=Uv(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(p,Ev)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var Yv=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xf(t),e.set(t,n)),n}},xf=class{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};function $v(i){return i===Zs||i===La||i===Da}function Zv(i,t,e,n,s,r){let o=new so,l=new gf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return a.add(x),x===0?"uv":`uv${x}`}function p(x,S,$,b,A,D){let C=b.fog,P=A.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||B,V),H=f[x.type],I=n.precision;x.precision!==null&&(I=n.getMaxPrecision(x.precision),I!==x.precision&&Ee("WebGLProgram.getParameters:",x.precision,"not supported, using",I,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=W!==void 0?W.length:0,N=0;P.morphAttributes.position!==void 0&&(N=1),P.morphAttributes.normal!==void 0&&(N=2),P.morphAttributes.color!==void 0&&(N=3);let et,k,j,z;if(H){let Ut=us[H];et=Ut.vertexShader,k=Ut.fragmentShader}else{et=x.vertexShader,k=x.fragmentShader;let Ut=l.getVertexShaderStage(x),jt=l.getFragmentShaderStage(x);l.update(x,Ut,jt),j=Ut.id,z=jt.id}let it=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),pt=A.isInstancedMesh===!0,_t=A.isBatchedMesh===!0,vt=!!x.map,Rt=!!x.matcap,ht=!!F,G=ht&&F.isPMREMTexture===!0,O=!!x.aoMap,L=!!x.lightMap,U=!!x.bumpMap&&x.wireframe===!1,Z=!!x.normalMap,Q=!!x.displacementMap,tt=!!x.emissiveMap,mt=!!x.metalnessMap,Tt=!!x.roughnessMap,ft=x.anisotropy>0,Y=x.clearcoat>0,qt=x.diffuseRoughness>0,Vt=x.dispersion>0,Xt=x.retroreflectivity>0,kt=x.iridescence>0,ie=x.sheen>0,Kt=x.transmission>0,he=ft&&!!x.anisotropyMap,R=Y&&!!x.clearcoatMap,M=Y&&!!x.clearcoatNormalMap,at=Y&&!!x.clearcoatRoughnessMap,K=qt&&!!x.diffuseRoughnessMap,X=kt&&!!x.iridescenceMap,ct=kt&&!!x.iridescenceThicknessMap,gt=ie&&!!x.sheenColorMap,st=ie&&!!x.sheenRoughnessMap,ut=!!x.specularMap,bt=!!x.specularColorMap,Yt=!!x.specularIntensityMap,nt=Kt&&!!x.transmissionMap,yt=Kt&&!!x.thicknessMap,Mt=!!x.gradientMap,Dt=!!x.alphaMap,Ot=x.alphaTest>0,Zt=!!x.alphaHash,Jt=!!x.extensions,Bt=ls;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let Pt=G?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Nt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:k,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:I,batching:_t,batchingColor:_t&&A._colorsTexture!==null,instancing:pt,instancingColor:pt&&A.instanceColor!==null,instancingMorph:pt&&A.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:Rt,envMap:ht,envMapMode:ht&&F.mapping,envMapPMREM:G,envMapMaxLod:G?Pt.length-1:null,envMapSize:G?Pt[0].width:null,aoMap:O,lightMap:L,bumpMap:U,normalMap:Z,displacementMap:Q,emissiveMap:tt,normalMapObjectSpace:Z&&x.normalMapType===ip,normalMapTangentSpace:Z&&x.normalMapType===oh,packedNormalMap:Z&&x.normalMapType===oh&&$v(x.normalMap.format),metalnessMap:mt,roughnessMap:Tt,anisotropy:ft,anisotropyMap:he,clearcoat:Y,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:at,diffuseRoughness:qt,diffuseRoughnessMap:K,dispersion:Vt,retroreflection:Xt,iridescence:kt,iridescenceMap:X,iridescenceThicknessMap:ct,sheen:ie,sheenColorMap:gt,sheenRoughnessMap:st,specularMap:ut,specularColorMap:bt,specularIntensityMap:Yt,transmission:Kt,transmissionMap:nt,thicknessMap:yt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===bo&&x.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ot,alphaHash:Zt,combine:x.combine,mapUv:vt&&d(x.map.channel),aoMapUv:O&&d(x.aoMap.channel),lightMapUv:L&&d(x.lightMap.channel),bumpMapUv:U&&d(x.bumpMap.channel),normalMapUv:Z&&d(x.normalMap.channel),displacementMapUv:Q&&d(x.displacementMap.channel),emissiveMapUv:tt&&d(x.emissiveMap.channel),metalnessMapUv:mt&&d(x.metalnessMap.channel),roughnessMapUv:Tt&&d(x.roughnessMap.channel),anisotropyMapUv:he&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:X&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(x.sheenRoughnessMap.channel),specularMapUv:ut&&d(x.specularMap.channel),specularColorMapUv:bt&&d(x.specularColorMap.channel),specularIntensityMapUv:Yt&&d(x.specularIntensityMap.channel),transmissionMapUv:nt&&d(x.transmissionMap.channel),thicknessMapUv:yt&&d(x.thicknessMap.channel),alphaMapUv:Dt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Z||ft),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(vt||Dt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Z===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:N,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===en,decodeVideoTextureEmissive:tt&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===en,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Re,flipSided:x.side===Wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=a.has(1),Nt.vertexUv2s=a.has(2),Nt.vertexUv3s=a.has(3),a.clear(),Nt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let $ in x.defines)S.push($),S.push(x.defines[$]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=f[x.type],$;if(S){let b=us[S];$=vp.clone(b.uniforms)}else $=x.uniforms;return $}function T(x,S){let $=h.get(S);return $!==void 0?++$.usedTimes:($=new qv(i,S,x,s),c.push($),h.set(S,$)),$}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){l.remove(x)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:w}}function jv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,v,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function a(f,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let T=l(f,d,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,m,g){let y=l(f,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||Kv),n.length>1&&n.sort(d||kp),s.length>1&&s.sort(d||kp)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Jv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hp,i.set(n,[o])):s>=r.length?(o=new Hp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new lt,color:new oe};break;case"SpotLight":e={position:new lt,direction:new lt,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function tb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eb=0;function nb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ib(i){let t=new Qv,e=tb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new lt,r=new De,o=new De;function l(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,y=0,T=0,_=0,E=0,w=0,x=0,S=0,$=0;c.sort(nb);for(let A=0,D=c.length;A<D;A++){let C=c[A],P=C.color,B=C.intensity,V=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Zs?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*B,u+=P.g*B,f+=P.b*B;else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,W=e.get(C);W.shadowIntensity=I.intensity,W.shadowBias=I.bias,W.shadowNormalBias=I.normalBias,W.shadowRadius=I.radius,W.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=F;let rt=I.getViewportCount();for(let N=0;N<rt;N++)n.sunShadowMatrix[v+N]=I.getMatrix(N),n.sunShadowCascade[v+N]=I._cascadeData[N];v+=rt,p++}n.sun[d]=H,d++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,W=e.get(C);W.shadowIntensity=I.intensity,W.shadowBias=I.bias,W.shadowNormalBias=I.normalBias,W.shadowRadius=I.radius,W.shadowMapSize=I.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=H,m++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(P).multiplyScalar(B),H.distance=V,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[y]=H;let I=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,I.updateMatrices(C),C.castShadow&&$++),n.spotLightMatrix[y]=I.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=I.intensity,W.shadowBias=I.bias,W.shadowNormalBias=I.normalBias,W.shadowRadius=I.radius,W.shadowMapSize=I.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=F,x++}y++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(P).multiplyScalar(B),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=H,T++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let I=C.shadow,W=e.get(C);W.shadowIntensity=I.intensity,W.shadowBias=I.bias,W.shadowNormalBias=I.normalBias,W.shadowRadius=I.radius,W.shadowMapSize=I.mapSize,W.shadowCameraNear=I.camera.near,W.shadowCameraFar=I.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(B),H.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[_]=H,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==T||b.hemiLength!==_||b.numSunShadows!==p||b.numDirectionalShadows!==E||b.numPointShadows!==w||b.numSpotShadows!==x||b.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-$,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=$,b.sunLength=d,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=T,b.hemiLength=_,b.numSunShadows=p,b.numDirectionalShadows=E,b.numPointShadows=w,b.numSpotShadows=x,b.numSpotMaps=S,n.version=eb++)}function a(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let _=c[y];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function Gp(i){let t=new ib(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function sb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Gp(i),t.set(s,[l])):r>=o.length?(l=new Gp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`,ab=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],lb=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],Vp=new De,Ua=new lt,hf=new lt;function cb(i,t,e){let n=new zs,s=new Ft,r=new Ft,o=new Je,l=new sc,a=new rc,c={},h=e.maxTextureSize,u={[Ys]:Wn,[Wn]:Ys,[Re]:Re},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:rb,fragmentShader:ob}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===zd&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let $=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(xr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=w.length;P<B;P++){let V=w[P],F=V.shadow;if(F===void 0){Ee("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=I,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===vo){if(V.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ei(s.x,s.y,{format:Zs,type:Yi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new Ms(s.x,s.y,ci),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=rs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=_n,F.map.depthTexture.magFilter=_n}else V.isPointLight?(F.map=new Fa(s.x),F.map.depthTexture=new oa(s.x,qi)):(F.map=new Ei(s.x,s.y),F.map.depthTexture=new Ms(s.x,s.y,qi)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=rs,this.type===gr?(F.map.depthTexture.compareFunction=I?ju:Zu,F.map.depthTexture.minFilter=yn,F.map.depthTexture.magFilter=yn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=_n,F.map.depthTexture.magFilter=_n);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let W=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,S);let rt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let N=0;N<W;N++){let et=F.getCamera(N);if(V.isPointLight){let k=F.camera,j=F.matrix,z=V.distance||k.far;z!==k.far&&(k.far=z,k.updateProjectionMatrix()),Ua.setFromMatrixPosition(V.matrixWorld),k.position.copy(Ua),hf.copy(k.position),hf.add(ab[N]),k.up.copy(lb[N]),k.lookAt(hf),k.updateMatrixWorld(),j.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Vp.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Vp,k.coordinateSystem,k.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,N),i.clear();else{N===0&&(i.setRenderTarget(F.map),i.clear());let k=F.getViewport(N);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),D.viewport(o)}n=F.getFrustum(N),_(x,S,et,V,rt,this.type)}F.isPointLightShadow!==!0&&this.type===vo&&y(F,S),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget($,b,A)};function y(w,x){let S=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ei(s.x,s.y,{format:Zs,type:Yi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function T(w,x,S,$){let b=null,A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)b=A;else if(b=S.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=b.uuid,C=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let B=P[C];B===void 0&&(B=b.clone(),P[C]=B,x.addEventListener("dispose",E)),b=B}if(b.visible=x.visible,b.wireframe=x.wireframe,$===vo?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=S}return b}function _(w,x,S,$,b,A){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===vo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=t.update(w),B=w.material;if(Array.isArray(B)){let V=P.groups;for(let F=0,H=V.length;F<H;F++){let I=V[F],W=B[I.materialIndex];if(W&&W.visible){let rt=T(w,W,$,A);w.onBeforeShadow(i,w,x,S,P,rt,I),i.renderBufferDirect(S,null,P,rt,w,I),w.onAfterShadow(i,w,x,S,P,rt,I)}}}else if(B.visible){let V=T(w,B,$,A);w.onBeforeShadow(i,w,x,S,P,V,null),i.renderBufferDirect(S,null,P,V,w,null),w.onAfterShadow(i,w,x,S,P,V,null)}}let C=w.children;for(let P=0,B=C.length;P<B;P++)_(C[P],x,S,$,b,A)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let $=c[S],b=w.target.uuid;b in $&&($[b].dispose(),delete $[b])}}}function hb(i,t){function e(){let nt=!1,yt=new Je,Mt=null,Dt=new Je(0,0,0,0);return{setMask:function(Ot){Mt!==Ot&&!nt&&(i.colorMask(Ot,Ot,Ot,Ot),Mt=Ot)},setLocked:function(Ot){nt=Ot},setClear:function(Ot,Zt,Jt,Bt,Pt){Pt===!0&&(Ot*=Bt,Zt*=Bt,Jt*=Bt),yt.set(Ot,Zt,Jt,Bt),Dt.equals(yt)===!1&&(i.clearColor(Ot,Zt,Jt,Bt),Dt.copy(yt))},reset:function(){nt=!1,Mt=null,Dt.set(-1,0,0,0)}}}function n(){let nt=!1,yt=!1,Mt=null,Dt=null,Ot=null;return{setReversed:function(Zt){if(yt!==Zt){let Jt=t.get("EXT_clip_control");Zt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),yt=Zt;let Bt=Ot;Ot=null,this.setClear(Bt)}},getReversed:function(){return yt},setTest:function(Zt){Zt?ot(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Zt){Mt!==Zt&&!nt&&(i.depthMask(Zt),Mt=Zt)},setFunc:function(Zt){if(yt&&(Zt=dp[Zt]),Dt!==Zt){switch(Zt){case Fl:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case zl:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Hl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=Zt}},setLocked:function(Zt){nt=Zt},setClear:function(Zt){Ot!==Zt&&(Ot=Zt,yt&&(Zt=1-Zt),i.clearDepth(Zt))},reset:function(){nt=!1,Mt=null,Dt=null,Ot=null,yt=!1}}}function s(){let nt=!1,yt=null,Mt=null,Dt=null,Ot=null,Zt=null,Jt=null,Bt=null,Pt=null;return{setTest:function(Nt){nt||(Nt?ot(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Nt){yt!==Nt&&!nt&&(i.stencilMask(Nt),yt=Nt)},setFunc:function(Nt,Ut,jt){(Mt!==Nt||Dt!==Ut||Ot!==jt)&&(i.stencilFunc(Nt,Ut,jt),Mt=Nt,Dt=Ut,Ot=jt)},setOp:function(Nt,Ut,jt){(Zt!==Nt||Jt!==Ut||Bt!==jt)&&(i.stencilOp(Nt,Ut,jt),Zt=Nt,Jt=Ut,Bt=jt)},setLocked:function(Nt){nt=Nt},setClear:function(Nt){Pt!==Nt&&(i.clearStencil(Nt),Pt=Nt)},reset:function(){nt=!1,yt=null,Mt=null,Dt=null,Ot=null,Zt=null,Jt=null,Bt=null,Pt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,_=null,E=null,w=null,x=null,S=new oe(0,0,0),$=0,b=!1,A=null,D=null,C=null,P=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(I)[1]),F=H>=1):I.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),F=H>=2);let W=null,rt={},N=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),k=new Je().fromArray(N),j=new Je().fromArray(et);function z(nt,yt,Mt,Dt){let Ot=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(nt,Zt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<Mt;Jt++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(yt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Zt}let it={};it[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Jr),Z(!1),Q(Ru),ot(i.CULL_FACE),L(xr);function ot(nt){h[nt]!==!0&&(i.enable(nt),h[nt]=!0)}function pt(nt){h[nt]!==!1&&(i.disable(nt),h[nt]=!1)}function _t(nt,yt){return nt===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===yt&&f[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),f[i.DRAW_FRAMEBUFFER]=yt,f[i.READ_FRAMEBUFFER]=yt,!0):f[nt]===yt?!1:(i.bindFramebuffer(nt,yt),f[nt]=yt,!0)}function vt(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),f[nt]||null}function Rt(nt,yt){let Mt=p,Dt=!1;if(nt){Mt=d.get(yt),Mt===void 0&&(Mt=[],d.set(yt,Mt));let Ot=nt.textures;if(Mt.length!==Ot.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,Jt=Ot.length;Zt<Jt;Zt++)Mt[Zt]=i.COLOR_ATTACHMENT0+Zt;Mt.length=Ot.length,Dt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Mt)}function ht(nt){return v!==nt?(i.useProgram(nt),v=nt,!0):!1}let G={[_r]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};G[Gd]=i.MIN,G[Vd]=i.MAX;let O={[_c]:i.ZERO,[yc]:i.ONE,[Wd]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[vc]:i.CONSTANT_ALPHA,[bc]:i.ONE_MINUS_CONSTANT_ALPHA};function L(nt,yt,Mt,Dt,Ot,Zt,Jt,Bt,Pt,Nt){if(nt===xr){m===!0&&(pt(i.BLEND),m=!1);return}if(m===!1&&(ot(i.BLEND),m=!0),nt!==xc){if(nt!==g||Nt!==b){if((y!==_r||E!==_r)&&(i.blendEquation(i.FUNC_ADD),y=_r,E=_r),Nt)switch(nt){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:we("WebGLState: Invalid blending: ",nt);break}else switch(nt){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",nt);break}T=null,_=null,w=null,x=null,S.set(0,0,0),$=0,g=nt,b=Nt}return}Ot=Ot||yt,Zt=Zt||Mt,Jt=Jt||Dt,(yt!==y||Ot!==E)&&(i.blendEquationSeparate(G[yt],G[Ot]),y=yt,E=Ot),(Mt!==T||Dt!==_||Zt!==w||Jt!==x)&&(i.blendFuncSeparate(O[Mt],O[Dt],O[Zt],O[Jt]),T=Mt,_=Dt,w=Zt,x=Jt),(Bt.equals(S)===!1||Pt!==$)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Pt),S.copy(Bt),$=Pt),g=nt,b=!1}function U(nt,yt){nt.side===Re?pt(i.CULL_FACE):ot(i.CULL_FACE);let Mt=nt.side===Wn;yt&&(Mt=!Mt),Z(Mt),nt.blending===bo&&nt.transparent===!1?L(xr):L(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let Dt=nt.stencilWrite;l.setTest(Dt),Dt&&(l.setMask(nt.stencilWriteMask),l.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),l.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),mt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(nt){A!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),A=nt)}function Q(nt){nt!==Fd?(ot(i.CULL_FACE),nt!==D&&(nt===Ru?i.cullFace(i.BACK):nt===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),D=nt}function tt(nt){nt!==C&&(F&&i.lineWidth(nt),C=nt)}function mt(nt,yt,Mt){nt?(ot(i.POLYGON_OFFSET_FILL),(P!==yt||B!==Mt)&&(P=yt,B=Mt,o.getReversed()&&(yt=-yt,Mt=-Mt),i.polygonOffset(yt,Mt))):pt(i.POLYGON_OFFSET_FILL)}function Tt(nt){nt?ot(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ft(nt){nt===void 0&&(nt=i.TEXTURE0+V-1),W!==nt&&(i.activeTexture(nt),W=nt)}function Y(nt,yt,Mt){Mt===void 0&&(W===null?Mt=i.TEXTURE0+V-1:Mt=W);let Dt=rt[Mt];Dt===void 0&&(Dt={type:void 0,texture:void 0},rt[Mt]=Dt),(Dt.type!==nt||Dt.texture!==yt)&&(W!==Mt&&(i.activeTexture(Mt),W=Mt),i.bindTexture(nt,yt||it[nt]),Dt.type=nt,Dt.texture=yt)}function qt(){let nt=rt[W];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function kt(){try{i.texSubImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function ie(){try{i.texSubImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function R(){try{i.texStorage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function M(){try{i.texStorage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function at(){try{i.texImage2D(...arguments)}catch(nt){we("WebGLState:",nt)}}function K(){try{i.texImage3D(...arguments)}catch(nt){we("WebGLState:",nt)}}function X(nt){return u[nt]!==void 0?u[nt]:i.getParameter(nt)}function ct(nt,yt){u[nt]!==yt&&(i.pixelStorei(nt,yt),u[nt]=yt)}function gt(nt){k.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),k.copy(nt))}function st(nt){j.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),j.copy(nt))}function ut(nt,yt){let Mt=c.get(yt);Mt===void 0&&(Mt=new WeakMap,c.set(yt,Mt));let Dt=Mt.get(nt);Dt===void 0&&(Dt=i.getUniformBlockIndex(yt,nt.name),i.uniformBlockBinding(yt,Dt,Dt),Mt.set(nt,Dt))}function bt(nt,yt,Mt){let Ot=c.get(yt).get(nt);a[Ot]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,Mt),a[Ot]=Mt)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,rt={},f={},a={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,_=null,E=null,w=null,x=null,S=new oe(0,0,0),$=0,b=!1,A=null,D=null,C=null,P=null,B=null,k.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ot,disable:pt,bindFramebuffer:_t,getBoundFramebuffer:vt,drawBuffers:Rt,useProgram:ht,setBlending:L,setMaterial:U,setFlipSided:Z,setCullFace:Q,setLineWidth:tt,setPolygonOffset:mt,setScissorTest:Tt,activeTexture:ft,bindTexture:Y,unbindTexture:qt,compressedTexImage2D:Vt,compressedTexImage3D:Xt,texImage2D:at,texImage3D:K,pixelStorei:ct,getParameter:X,updateUBOMapping:ut,uniformBlockBinding:bt,texStorage2D:R,texStorage3D:M,texSubImage2D:kt,texSubImage3D:ie,compressedTexSubImage2D:Kt,compressedTexSubImage3D:he,scissor:gt,viewport:st,reset:Yt}}function ub(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):to("canvas")}function y(R,M,at){let K=1,X=he(R);if((X.width>at||X.height>at)&&(K=at/Math.max(X.width,X.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ct=Math.floor(K*X.width),gt=Math.floor(K*X.height);f===void 0&&(f=g(ct,gt));let st=M?g(ct,gt):f;return st.width=ct,st.height=gt,st.getContext("2d").drawImage(R,0,0,ct,gt),Ee("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ct+"x"+gt+")."),st}else return"data"in R&&Ee("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),R;return R}function T(R){return R.type===ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,M,at,K,X,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;K&&(gt=t.get("EXT_texture_norm16"),gt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=M;if(M===i.RED&&(at===i.FLOAT&&(st=i.R32F),at===i.HALF_FLOAT&&(st=i.R16F),at===i.UNSIGNED_BYTE&&(st=i.R8),at===i.UNSIGNED_SHORT&&gt&&(st=gt.R16_EXT),at===i.SHORT&&gt&&(st=gt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(st=i.R8UI),at===i.UNSIGNED_SHORT&&(st=i.R16UI),at===i.UNSIGNED_INT&&(st=i.R32UI),at===i.BYTE&&(st=i.R8I),at===i.SHORT&&(st=i.R16I),at===i.INT&&(st=i.R32I)),M===i.RG&&(at===i.FLOAT&&(st=i.RG32F),at===i.HALF_FLOAT&&(st=i.RG16F),at===i.UNSIGNED_BYTE&&(st=i.RG8),at===i.UNSIGNED_SHORT&&gt&&(st=gt.RG16_EXT),at===i.SHORT&&gt&&(st=gt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(st=i.RG8UI),at===i.UNSIGNED_SHORT&&(st=i.RG16UI),at===i.UNSIGNED_INT&&(st=i.RG32UI),at===i.BYTE&&(st=i.RG8I),at===i.SHORT&&(st=i.RG16I),at===i.INT&&(st=i.RG32I)),M===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(st=i.RGB8UI),at===i.UNSIGNED_SHORT&&(st=i.RGB16UI),at===i.UNSIGNED_INT&&(st=i.RGB32UI),at===i.BYTE&&(st=i.RGB8I),at===i.SHORT&&(st=i.RGB16I),at===i.INT&&(st=i.RGB32I)),M===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),at===i.UNSIGNED_INT&&(st=i.RGBA32UI),at===i.BYTE&&(st=i.RGBA8I),at===i.SHORT&&(st=i.RGBA16I),at===i.INT&&(st=i.RGBA32I)),M===i.RGB&&(at===i.UNSIGNED_SHORT&&gt&&(st=gt.RGB16_EXT),at===i.SHORT&&gt&&(st=gt.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),M===i.RGBA){let ut=ct?Qo:Xe.getTransfer(X);at===i.FLOAT&&(st=i.RGBA32F),at===i.HALF_FLOAT&&(st=i.RGBA16F),at===i.UNSIGNED_BYTE&&(st=ut===en?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&gt&&(st=gt.RGBA16_EXT),at===i.SHORT&&gt&&(st=gt.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(R,M){let at;return R?M===null||M===qi||M===vr?at=i.DEPTH24_STENCIL8:M===ci?at=i.DEPTH32F_STENCIL8:M===So&&(at=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qi||M===vr?at=i.DEPTH_COMPONENT24:M===ci?at=i.DEPTH_COMPONENT32F:M===So&&(at=i.DEPTH_COMPONENT16),at}function S(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function $(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),v.register(R,M,M)}function b(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function A(R){C(R.target)}function D(R){P(R.target)}function C(R){R.removeEventListener("dispose",A),b(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",D),b(R),H(R)}function B(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):C(M))}p.clear(),u.clear()}function V(R){let M=n.get(R);if(M.__webglInit===void 0)return;let at=R.source,K=d.get(at);if(K){let X=K[M.__cacheKey];X.usedTimes--,X.usedTimes===0&&F(R),Object.keys(K).length===0&&d.delete(at)}n.remove(R)}function F(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let at=R.source,K=d.get(at);delete K[M.__cacheKey],o.memory.textures--}function H(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let at=R.depthTexture;if(at&&at.renderTarget===R&&C(at),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let ct=0;ct<M.__webglFramebuffer[X].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[X][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)i.deleteFramebuffer(M.__webglFramebuffer[X]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let K=R.textures;for(let X=0,ct=K.length;X<ct;X++){let gt=n.get(K[X]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(K[X])}n.remove(R)}let I=0;function W(){I=0}function rt(){return I}function N(R){I=R}function et(){let R=I;return R>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function k(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function j(R,M){let at=n.get(R);if(R.isVideoTexture&&ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&at.__version!==R.version){let K=R.image;if(K===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{L(at,R,M);return}}else R.isExternalTexture&&(at.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+M)}function z(R,M){let at=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&at.__version!==R.version){L(at,R,M);return}else R.isExternalTexture&&(at.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+M)}function it(R,M){let at=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&at.__version!==R.version){L(at,R,M);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+M)}function ot(R,M){let at=n.get(R);if(R.version>0&&at.__version!==R.version){U(at,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+M)}let pt={[wn]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Wl]:i.MIRRORED_REPEAT},_t={[_n]:i.NEAREST,[Sc]:i.NEAREST_MIPMAP_NEAREST,[Gu]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[ep]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},vt={[rp]:i.NEVER,[Ku]:i.ALWAYS,[op]:i.LESS,[Zu]:i.LEQUAL,[ap]:i.EQUAL,[ju]:i.GEQUAL,[lp]:i.GREATER,[cp]:i.NOTEQUAL};function Rt(R,M){let at=M.magFilter,K=M.minFilter;if(M.type===ci&&M.format!==rs&&M.format!==cs&&t.has("OES_texture_float_linear")===!1&&((at!==_n||K!==_n&&K!==Sc)&&is("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=_n,K=K!==_n&&K!==yn&&M.mipmaps.length>0?Sc:_n),i.texParameteri(R,i.TEXTURE_WRAP_S,pt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,pt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,pt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_t[at]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_t[K]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==Gu&&M.minFilter!==yr||M.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ht(R,M){let at=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A),$(M));let K=M.source,X=d.get(K);X===void 0&&(X={},d.set(K,X));let ct=k(M);if(ct!==R.__cacheKey){X[ct]===void 0&&(X[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),X[ct].usedTimes++;let gt=X[R.__cacheKey];gt!==void 0&&(X[R.__cacheKey].usedTimes--,gt.usedTimes===0&&F(M)),R.__cacheKey=ct,R.__webglTexture=X[ct].texture}return at}function G(R,M,at){return Math.floor(Math.floor(R/at)/M)}function O(R,M,at,K){let ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,at,K,M.data);else{ct.sort((Yt,nt)=>Yt.start-nt.start);let gt=0;for(let Yt=1;Yt<ct.length;Yt++){let nt=ct[gt],yt=ct[Yt],Mt=nt.start+nt.count,Dt=G(yt.start,M.width,4),Ot=G(nt.start,M.width,4);yt.start<=Mt+1&&Dt===Ot&&G(yt.start+yt.count-1,M.width,4)===Dt?nt.count=Math.max(nt.count,yt.start+yt.count-nt.start):(++gt,ct[gt]=yt)}ct.length=gt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Yt=0,nt=ct.length;Yt<nt;Yt++){let yt=ct[Yt],Mt=Math.floor(yt.start/4),Dt=Math.ceil(yt.count/4),Ot=Mt%M.width,Zt=Math.floor(Mt/M.width),Jt=Dt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Ot,Zt,Jt,Bt,at,K,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function L(R,M,at){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let X=ht(R,M),ct=M.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+at);let gt=n.get(ct);if(ct.version!==gt.__version||X===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Bt=Xe.getPrimaries(Xe.workingColorSpace),Pt=M.colorSpace===Cs?null:Xe.getPrimaries(M.colorSpace),Nt=M.colorSpace===Cs||Bt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ut=y(M.image,!1,s.maxTextureSize);ut=Kt(M,ut);let bt=r.convert(M.format,M.colorSpace),Yt=r.convert(M.type),nt=w(M.internalFormat,bt,Yt,M.normalized,M.colorSpace,M.isVideoTexture);Rt(K,M);let yt,Mt=M.mipmaps,Dt=M.isVideoTexture!==!0,Ot=gt.__version===void 0||X===!0,Zt=ct.dataReady,Jt=S(M,ut);if(M.isDepthTexture)nt=x(M.format===cs,M.type),Ot&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,nt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,nt,ut.width,ut.height,0,bt,Yt,null));else if(M.isDataTexture)if(Mt.length>0){Dt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Jt,nt,Mt[0].width,Mt[0].height);for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)yt=Mt[Bt],Dt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,bt,Yt,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,nt,yt.width,yt.height,0,bt,Yt,yt.data);M.generateMipmaps=!1}else Dt?(Ot&&e.texStorage2D(i.TEXTURE_2D,Jt,nt,ut.width,ut.height),Zt&&O(M,ut,bt,Yt)):e.texImage2D(i.TEXTURE_2D,0,nt,ut.width,ut.height,0,bt,Yt,ut.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Dt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,nt,Mt[0].width,Mt[0].height,ut.depth);for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)if(yt=Mt[Bt],M.format!==$i)if(bt!==null)if(Dt){if(Zt)if(M.layerUpdates.size>0){let Nt=lf(yt.width,yt.height,M.format,M.type);for(let Ut of M.layerUpdates){let jt=yt.data.subarray(Ut*Nt/yt.data.BYTES_PER_ELEMENT,(Ut+1)*Nt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,Ut,yt.width,yt.height,1,bt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,ut.depth,bt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,nt,yt.width,yt.height,ut.depth,0,yt.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,ut.depth,bt,Yt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,nt,yt.width,yt.height,ut.depth,0,bt,Yt,yt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Dt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Jt,nt,Mt[0].width,Mt[0].height);for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)yt=Mt[Bt],M.format!==$i?bt!==null?Dt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,bt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,nt,yt.width,yt.height,0,yt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,bt,Yt,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,nt,yt.width,yt.height,0,bt,Yt,yt.data)}else if(M.isDataArrayTexture)if(Dt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,nt,ut.width,ut.height,ut.depth),Zt)if(M.layerUpdates.size>0){let Bt=lf(ut.width,ut.height,M.format,M.type);for(let Pt of M.layerUpdates){let Nt=ut.data.subarray(Pt*Bt/ut.data.BYTES_PER_ELEMENT,(Pt+1)*Bt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,ut.width,ut.height,1,bt,Yt,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,bt,Yt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,ut.width,ut.height,ut.depth,0,bt,Yt,ut.data);else if(M.isData3DTexture)Dt?(Ot&&e.texStorage3D(i.TEXTURE_3D,Jt,nt,ut.width,ut.height,ut.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,bt,Yt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,nt,ut.width,ut.height,ut.depth,0,bt,Yt,ut.data);else if(M.isFramebufferTexture){if(Ot)if(Dt)e.texStorage2D(i.TEXTURE_2D,Jt,nt,ut.width,ut.height);else{let Bt=ut.width,Pt=ut.height;for(let Nt=0;Nt<Jt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,nt,Bt,Pt,0,bt,Yt,null),Bt>>=1,Pt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Bt=i.canvas;if(Bt.getAttribute("content")!=="drawable"&&Bt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Bt){Bt.appendChild(ut),u.add(M),Bt.onpaint=jt=>{let Qt=jt.changedElements;for(let ee of u)Qt.includes(ee.image)&&(ee.needsUpdate=!0)},Bt.requestPaint();return}let Pt;try{Pt=Bt.getElementImageDefaultSize(ut)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;Bt.requestPaint();return}let Nt=Math.ceil(Pt.width),Ut=Math.ceil(Pt.height);if(Nt===0||Ut===0)return;(Ot||R.__width!==Nt||R.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Nt,R.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:Nt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Dt&&Ot){let Bt=he(Mt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,nt,Bt.width,Bt.height)}for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)yt=Mt[Bt],Dt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,bt,Yt,yt):e.texImage2D(i.TEXTURE_2D,Bt,nt,bt,Yt,yt);M.generateMipmaps=!1}else if(Dt){if(Ot){let Bt=he(ut);e.texStorage2D(i.TEXTURE_2D,Jt,nt,Bt.width,Bt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Yt,ut)}else e.texImage2D(i.TEXTURE_2D,0,nt,bt,Yt,ut);T(M)&&M.mipmapsAutoUpdate===!0&&_(K),gt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function U(R,M,at){if(M.image.length!==6)return;let K=ht(R,M),X=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+at);let ct=n.get(X);if(X.version!==ct.__version||K===!0){e.activeTexture(i.TEXTURE0+at);let gt=Xe.getPrimaries(Xe.workingColorSpace),st=M.colorSpace===Cs?null:Xe.getPrimaries(M.colorSpace),ut=M.colorSpace===Cs||gt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let bt=M.isCompressedTexture||M.image[0].isCompressedTexture,Yt=M.image[0]&&M.image[0].isDataTexture,nt=[];for(let Ut=0;Ut<6;Ut++)!bt&&!Yt?nt[Ut]=y(M.image[Ut],!0,s.maxCubemapSize):nt[Ut]=Yt?M.image[Ut].image:M.image[Ut],nt[Ut]=Kt(M,nt[Ut]);let yt=nt[0],Mt=r.convert(M.format,M.colorSpace),Dt=r.convert(M.type),Ot=w(M.internalFormat,Mt,Dt,M.normalized,M.colorSpace),Zt=M.isVideoTexture!==!0,Jt=ct.__version===void 0||K===!0,Bt=X.dataReady,Pt=S(M,yt);Rt(i.TEXTURE_CUBE_MAP,M);let Nt;if(M.isDepthTexture){if(Ot=x(M.format===cs,M.type),Jt)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,yt.width,yt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ot,yt.width,yt.height,0,Mt,Dt,null)}else if(bt){Zt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,yt.width,yt.height);for(let Ut=0;Ut<6;Ut++){Nt=nt[Ut].mipmaps;for(let jt=0;jt<Nt.length;jt++){let Qt=Nt[jt];M.format!==$i?Mt!==null?Zt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt,0,0,Qt.width,Qt.height,Mt,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt,Ot,Qt.width,Qt.height,0,Qt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt,0,0,Qt.width,Qt.height,Mt,Dt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt,Ot,Qt.width,Qt.height,0,Mt,Dt,Qt.data)}}}else{if(Nt=M.mipmaps,Zt&&Jt){Nt.length>0&&Pt++;let Ut=he(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Yt){Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,nt[Ut].width,nt[Ut].height,Mt,Dt,nt[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ot,nt[Ut].width,nt[Ut].height,0,Mt,Dt,nt[Ut].data);for(let jt=0;jt<Nt.length;jt++){let ee=Nt[jt].image[Ut].image;Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt+1,0,0,ee.width,ee.height,Mt,Dt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt+1,Ot,ee.width,ee.height,0,Mt,Dt,ee.data)}}else{Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Mt,Dt,nt[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ot,Mt,Dt,nt[Ut]);for(let jt=0;jt<Nt.length;jt++){let Qt=Nt[jt];Zt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt+1,0,0,Mt,Dt,Qt.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,jt+1,Ot,Mt,Dt,Qt.image[Ut])}}}T(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ct.__version=X.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Z(R,M,at,K,X,ct){let gt=r.convert(at.format,at.colorSpace),st=r.convert(at.type),ut=w(at.internalFormat,gt,st,at.normalized,at.colorSpace),bt=n.get(M),Yt=n.get(at);if(Yt.__renderTarget=M,!bt.__hasExternalTextures){let nt=Math.max(1,M.width>>ct),yt=Math.max(1,M.height>>ct);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,ct,ut,nt,yt,M.depth,0,gt,st,null):e.texImage2D(X,ct,ut,nt,yt,0,gt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),kt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,X,Yt.__webglTexture,0,Xt(M)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,X,Yt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(R,M,at){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let K=M.depthTexture,X=K&&K.isDepthTexture?K.type:null,ct=x(M.stencilBuffer,X),gt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;kt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(M),ct,M.width,M.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,R)}else{let K=M.textures;for(let X=0;X<K.length;X++){let ct=K[X],gt=r.convert(ct.format,ct.colorSpace),st=r.convert(ct.type),ut=w(ct.internalFormat,gt,st,ct.normalized,ct.colorSpace);kt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(M),ut,M.width,M.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(M),ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(R,M,at){let K=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(M.depthTexture);X.__renderTarget=M;let ct=K?M.depthTexture.image[0]:M.depthTexture.image;(!X.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),K?ot(M.depthTexture,0):j(M.depthTexture,0);let gt=X.__webglTexture,st=Xt(M),ut=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,bt=M.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===rs)kt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ut,gt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ut,gt,0);else if(M.depthTexture.format===cs)kt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ut,gt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ut,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(R){let M=n.get(R),at=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let X=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",X)};K.addEventListener("dispose",X),M.__depthDisposeCallback=X}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(at)for(let K=0;K<6;K++)tt(M.__webglFramebuffer[K],R,K);else R.texture.mipmaps.length>0?tt(M.__webglFramebuffer[0],R,0):tt(M.__webglFramebuffer,R,0);else if(at){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),Q(M.__webglDepthbuffer[K],R,!1);else{let X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Q(M.__webglDepthbuffer,R,!1);else{let X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,M,at){let K=n.get(R);M!==void 0&&Z(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&mt(R)}function ft(R){let M=R.texture,at=n.get(R),K=n.get(M);R.addEventListener("dispose",D),$(R);let X=R.textures,ct=R.isWebGLCubeRenderTarget===!0,gt=X.length>1;if(gt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,o.memory.textures++),ct){at.__webglFramebuffer=[];for(let st=0;st<6;st++)if(M.mipmaps.length>0){at.__webglFramebuffer[st]=[];for(let ut=0;ut<M.mipmaps.length;ut++)at.__webglFramebuffer[st][ut]=i.createFramebuffer()}else at.__webglFramebuffer[st]=i.createFramebuffer()}else{if(M.mipmaps.length>0){at.__webglFramebuffer=[];for(let st=0;st<M.mipmaps.length;st++)at.__webglFramebuffer[st]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(gt)for(let st=0,ut=X.length;st<ut;st++){let bt=n.get(X[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&kt(R)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let st=0;st<X.length;st++){let ut=X[st];at.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let bt=r.convert(ut.format,ut.colorSpace),Yt=r.convert(ut.type),nt=w(ut.internalFormat,bt,Yt,ut.normalized,ut.colorSpace,R.isXRRenderTarget===!0),yt=Xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,nt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(at.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,M);for(let st=0;st<6;st++)if(M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)Z(at.__webglFramebuffer[st][ut],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ut);else Z(at.__webglFramebuffer[st],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);T(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let st=0,ut=X.length;st<ut;st++){let bt=X[st],Yt=n.get(bt),nt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Yt.__webglTexture),Rt(nt,bt),Z(at.__webglFramebuffer,R,bt,i.COLOR_ATTACHMENT0+st,nt,0),T(bt)&&_(nt)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,K.__webglTexture),Rt(st,M),M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)Z(at.__webglFramebuffer[ut],R,M,i.COLOR_ATTACHMENT0,st,ut);else Z(at.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,st,0);T(M)?_(st):M.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&mt(R)}function Y(R){let M=R.textures;for(let at=0,K=M.length;at<K;at++){let X=M[at];if(T(X)&&X.mipmapsAutoUpdate===!0){let ct=E(R),gt=n.get(X).__webglTexture;e.bindTexture(ct,gt),_(ct),e.unbindTexture()}}}let qt=[];function Vt(R){if(R.samples>0){if(kt(R)===!1){let M=R.textures,at=R.width,K=R.height,X=i.COLOR_BUFFER_BIT,ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(R),st=M.length>1;if(st)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[bt]);let Yt=n.get(M[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,at,K,0,0,at,K,X,i.NEAREST),a===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&qt.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[bt]);let Yt=n.get(M[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&a){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Xt(R){return Math.min(s.maxSamples,R.samples)}function kt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ie(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Kt(R,M){let at=R.colorSpace,K=R.format,X=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||at!==Jo&&at!==Cs&&(Xe.getTransfer(at)===en?(K!==$i||X!==gi)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",at)),M}function he(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=W,this.getTextureUnits=rt,this.setTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=z,this.setTexture3D=it,this.setTextureCube=ot,this.rebindTextures=Tt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=kt,this.dispose=B}function fb(i,t){function e(n,s=Cs){let r,o=Xe.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===So)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===$u)return i.RGB;if(n===$i)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Pa||n===Ia)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===La||n===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Uc)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===jc||n===Kc||n===Jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===eh||n===nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===th)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===sh||n===Da||n===rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:db,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new _f,g={},y=e.getContextAttributes(),T=null,_=null,E=[],w=[],x=new Ft,S=null,$=null,b=new Kn;b.viewport=new Je;let A=new Kn;A.viewport=new Je;let D=[b,A],C=new gc,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=E[k];return j===void 0&&(j=new ro,E[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=E[k];return j===void 0&&(j=new ro,E[k]=j),j.getGripSpace()},this.getHand=function(k){let j=E[k];return j===void 0&&(j=new ro,E[k]=j),j.getHandSpace()};function V(k){let j=w.indexOf(k.inputSource);if(j===-1)return;let z=E[j];z!==void 0&&(z.update(k.inputSource,k.frame,c||o),z.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let k=0;k<E.length;k++){let j=w[k];j!==null&&(w[k]=null,E[k].disconnect(j))}P=null,B=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,_=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),$!==null){let k=$.camera;k.fov=$.fov,k.zoom=$.zoom,k.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,it=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=y.stencil?cs:rs,it=y.stencil?vr:qi);let pt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ei(f.textureWidth,f.textureHeight,{format:$i,type:gi,depthTexture:new Ms(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ei(d.framebufferWidth,d.framebufferHeight,{format:$i,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(k){for(let j=0;j<k.removed.length;j++){let z=k.removed[j],it=w.indexOf(z);it>=0&&(w[it]=null,E[it].disconnect(z))}for(let j=0;j<k.added.length;j++){let z=k.added[j],it=w.indexOf(z);if(it===-1){for(let pt=0;pt<E.length;pt++)if(pt>=w.length){w.push(z),it=pt;break}else if(w[pt]===null){w[pt]=z,it=pt;break}if(it===-1)break}let ot=E[it];ot&&ot.connect(z)}}function I(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,z=k.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(z=m.depthFar)),C.near=A.near=b.near=j,C.far=A.far=b.far=z,(P!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,B=C.far),C.layers.mask=k.layers.mask|6,b.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let it=k.parent,ot=C.cameras;I(C,it);for(let pt=0;pt<ot.length;pt++)I(ot[pt],it);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),$===null&&k.isPerspectiveCamera&&($={camera:k,fov:k.fov,zoom:k.zoom}),W(k,C,it)};function W(k,j,z){z===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(z.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=no*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(k){a=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(k){return g[k]};let rt=null;function N(k,j){if(h=j.getViewerPose(c||o),p=j,h!==null){let z=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let it=!1;z.length!==C.cameras.length&&(C.cameras.length=0,it=!0);for(let vt=0;vt<z.length;vt++){let Rt=z[vt],ht=null;if(d!==null)ht=d.getViewport(Rt);else{let O=u.getViewSubImage(f,Rt);ht=O.viewport,vt===0&&(t.setRenderTargetTextures(_,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(_))}let G=D[vt];G===void 0&&(G=new Kn,G.layers.enable(vt),G.viewport=new Je,D[vt]=G),G.matrix.fromArray(Rt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Rt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ht.x,ht.y,ht.width,ht.height),vt===0&&(C.matrix.copy(G.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),it===!0&&C.cameras.push(G)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let vt=u.getDepthInformation(z[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let vt=0;vt<z.length;vt++){let Rt=z[vt].camera;if(Rt){let ht=g[Rt];ht||(ht=new aa,g[Rt]=ht);let G=u.getCameraImage(Rt);ht.sourceTexture=G}}}}for(let z=0;z<E.length;z++){let it=w[z],ot=E[z];it!==null&&ot!==void 0&&ot.update(it,j,c||o)}rt&&rt(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let et=new Wp;et.setAnimationLoop(N),this.setAnimationLoop=function(k){rt=k},this.dispose=function(){}}},mb=new De,tm=new Le;tm.set(-1,0,0,0,1,0,0,0,1);function gb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,rf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,_=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xb(i,t,e,n){let s={},r={};function o(y,T){let _=T.program;n.uniformBlockBinding(y,_,s[y.id])}function l(y,T){let _=s[y.id];_===void 0&&(p(y),_=a(y),s[y.id]=_,y.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(y,E);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function a(y){let T=i.createBuffer(),_=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=_.length;w<x;w++){let S=_[w];if(Array.isArray(S))for(let $=0,b=S.length;$<b;$++)h(S[$],w,$,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,_,E){if(f(y,T,_,E)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let $=0;$<x.length;$++){let b=x[$],A=v(b,!0);u(b,y.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,T,_){typeof y=="number"||typeof y=="boolean"?T[_]=y:y.isMatrix3?(T[_]=y.elements[0],T[_+1]=y.elements[1],T[_+2]=y.elements[2],T[_+3]=0,T[_+4]=y.elements[3],T[_+5]=y.elements[4],T[_+6]=y.elements[5],T[_+7]=0,T[_+8]=y.elements[6],T[_+9]=y.elements[7],T[_+10]=y.elements[8],T[_+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-_),_):y.toArray(T,_)}function f(y,T,_,E){let w=y.value,x=T+"_"+_;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let S=E[x],$=!1;for(let b=0;b<w.length;b++)d(w[b],S,b)===!0&&($=!0);return $}return d(w,E,x)}function d(y,T,_){if(T[_]===void 0)return typeof y=="number"||typeof y=="boolean"?T[_]=y:ArrayBuffer.isView(y)?T[_]=y.slice():T[_]=y.clone(),!0;{let E=T[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let T=y.uniforms,_=0,E=16;for(let x=0,S=T.length;x<S;x++){let $=Array.isArray(T[x])?T[x]:[T[x]];for(let b=0,A=$.length;b<A;b++){let D=$[b],C=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(T[x])||Array.isArray(D.value),B=_;for(let F=0,H=C.length;F<H;F++){let I=C[F],W=v(I,P),rt=_%E,N=rt%W.boundary,et=rt+N;_+=N,et!==0&&E-et<W.storage&&(_+=E-et),F===0&&(B=_),_+=W.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((_-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let w=_%E;return w>0&&(_+=E-w),y.__size=_,y.__cache={},this}function v(y,T){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function yb(){return hs===null&&(hs=new ai(_b,16,16,Zs,Yi),hs.name="DFG_LUT",hs.minFilter=yn,hs.magFilter=yn,hs.wrapS=ns,hs.wrapT=ns,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var dh=class{constructor(t={}){let{canvas:e=hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=gi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Cc,Rc,Ac]),g=new Set([gi,qi,So,vr,wc,Ec]),y=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],S=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,D=null,C=null,P=null,B=null;this._outputColorSpace=pe;let V=0,F=0,H=null,I=-1,W=null,rt=new Je,N=new Je,et=null,k=new oe(0),j=0,z=e.width,it=e.height,ot=1,pt=null,_t=null,vt=new Je(0,0,z,it),Rt=new Je(0,0,z,it),ht=!1,G=new zs,O=new Zl,L=!1,U=!1,Z=new De,Q=new lt,tt=new Je,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function ft(){return H===null?ot:1}let Y=n;function qt(q,St){return e.getContext(q,St)}let Vt,Xt,kt,ie,Kt,he,R,M,at,K,X,ct,gt,st,ut,bt,Yt,nt,yt,Mt,Dt,Ot,Zt;try{let q={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),Y===null){let St="webgl2";if(Y=qt(St,q),Y===null)throw qt(St)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(q){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),we("WebGLRenderer: "+q.message),q}function Jt(){Vt=new Py(Y),Vt.init(),Dt=new fb(Y,Vt),Xt=new yy(Y,Vt,t,Dt),kt=new hb(Y,Vt),Xt.reversedDepthBuffer&&f&&kt.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),P=Y.createFramebuffer(),B=Y.createFramebuffer(),ie=new Dy(Y),Kt=new jv,he=new ub(Y,Vt,kt,Kt,Xt,Dt,ie),R=new Cy(b),M=new Lx(Y),Ot=new xy(Y,M),at=new Iy(Y,M,ie,Ot),K=new Uy(Y,at,M,Ot,ie),nt=new Ny(Y,Xt,he),ut=new vy(Kt),X=new Zv(b,R,Vt,Xt,Ot,ut),ct=new gb(b,Kt),gt=new Jv,st=new sb(Vt),Yt=new gy(b,R,kt,K,p,a),bt=new cb(b,K,Xt),Zt=new xb(Y,ie,Xt,kt),yt=new _y(Y,Vt,ie),Mt=new Ly(Y,Vt,ie),ie.programs=X.programs,b.capabilities=Xt,b.extensions=Vt,b.properties=Kt,b.renderLists=gt,b.shadowMap=bt,b.state=kt,b.info=ie}v!==gi&&($=new Fy(v,e.width,e.height,l,s,r));let Bt=new yf(b,Y);this.xr=Bt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let q=Vt.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=Vt.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(q){q===void 0||q===ot||(ot=q,this.setSize(z,it,!1))},this.getSize=function(q){return q.set(z,it)},this.setSize=function(q,St,Ht=!0){if(Bt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}z=q,it=St,e.width=Math.floor(q*ot),e.height=Math.floor(St*ot),Ht===!0&&(e.style.width=q+"px",e.style.height=St+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,q,St)},this.getDrawingBufferSize=function(q){return q.set(z*ot,it*ot).floor()},this.setDrawingBufferSize=function(q,St,Ht){z=q,it=St,ot=Ht,e.width=Math.floor(q*Ht),e.height=Math.floor(St*Ht),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,q,St)},this.setEffects=function(q){if(v===gi){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(q){for(let St=0;St<q.length;St++)if(q[St].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(q||[])},this.getCurrentViewport=function(q){return q.copy(rt)},this.getViewport=function(q){return q.copy(vt)},this.setViewport=function(q,St,Ht,It){q.isVector4?vt.set(q.x,q.y,q.z,q.w):vt.set(q,St,Ht,It),kt.viewport(rt.copy(vt).multiplyScalar(ft()).round())},this.getScissor=function(q){return q.copy(Rt)},this.setScissor=function(q,St,Ht,It){q.isVector4?Rt.set(q.x,q.y,q.z,q.w):Rt.set(q,St,Ht,It),kt.scissor(N.copy(Rt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(q){kt.setScissorTest(ht=q)},this.setOpaqueSort=function(q){pt=q},this.setTransparentSort=function(q){_t=q},this.getClearColor=function(q){return q.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(q=!0,St=!0,Ht=!0){let It=0;if(q){let Lt=!1;if(H!==null){let se=H.texture.format;Lt=m.has(se)}if(Lt){let se=H.texture.type,ue=g.has(se),ne=Yt.getClearColor(),ae=Yt.getClearAlpha(),_e=ne.r,Se=ne.g,ke=ne.b;ue?(y[0]=_e,y[1]=Se,y[2]=ke,y[3]=ae,Y.clearBufferuiv(Y.COLOR,0,y)):(T[0]=_e,T[1]=Se,T[2]=ke,T[3]=ae,Y.clearBufferiv(Y.COLOR,0,T))}else It|=Y.COLOR_BUFFER_BIT}St&&(It|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ht&&(It|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),It!==0&&Y.clear(It)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(q){q.setRenderer(this),D=q},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),$!==null&&$.dispose(),Yt.dispose(),gt.dispose(),st.dispose(),he.dispose(),Kt.dispose(),R.dispose(),K.dispose(),at.dispose(),Ot.dispose(),Zt.dispose(),X.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",di),Bt.removeEventListener("sessionend",Io),Qi.stop()};function Pt(q){q.preventDefault(),ta("WebGLRenderer: Context Lost."),A=!0}function Nt(){ta("WebGLRenderer: Context Restored."),A=!1;let q=ie.autoReset,St=bt.enabled,Ht=bt.autoUpdate,It=bt.needsUpdate,Lt=bt.type;Jt(),ie.autoReset=q,bt.enabled=St,bt.autoUpdate=Ht,bt.needsUpdate=It,bt.type=Lt}function Ut(q){we("WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function jt(q){let St=q.target;St.removeEventListener("dispose",jt),Qt(St)}function Qt(q){ee(q),Kt.remove(q)}function ee(q){let St=Kt.get(q).programs;St!==void 0&&(St.forEach(function(Ht){X.releaseProgram(Ht)}),(q.isShaderMaterial||q.isNodeMaterial)&&X.releaseShaderCache(q))}this.renderBufferDirect=function(q,St,Ht,It,Lt,se){St===null&&(St=mt);let ue=Lt.isMesh&&Lt.matrixWorld.determinantAffine()<0,ne=$a(q,St,Ht,It,Lt);kt.setMaterial(It,ue);let ae=Ht.index,_e=1;if(It.wireframe===!0){if(ae=at.getWireframeAttribute(Ht),ae===void 0)return;_e=2}let Se=Ht.drawRange,ke=Ht.attributes.position,xe=Se.start*_e,Fe=(Se.start+Se.count)*_e;se!==null&&(xe=Math.max(xe,se.start*_e),Fe=Math.min(Fe,(se.start+se.count)*_e)),ae!==null?(xe=Math.max(xe,0),Fe=Math.min(Fe,ae.count)):ke!=null&&(xe=Math.max(xe,0),Fe=Math.min(Fe,ke.count));let un=Fe-xe;if(un<0||un===1/0)return;Ot.setup(Lt,It,ne,Ht,ae);let an,sn=yt;if(ae!==null&&(an=M.get(ae),sn=Mt,sn.setIndex(an)),Lt.isMesh)It.wireframe===!0?(kt.setLineWidth(It.wireframeLinewidth*ft()),sn.setMode(Y.LINES)):sn.setMode(Y.TRIANGLES);else if(Lt.isLine){let kn=It.linewidth;kn===void 0&&(kn=1),kt.setLineWidth(kn*ft()),Lt.isLineSegments?sn.setMode(Y.LINES):Lt.isLineLoop?sn.setMode(Y.LINE_LOOP):sn.setMode(Y.LINE_STRIP)}else Lt.isPoints?sn.setMode(Y.POINTS):Lt.isSprite&&sn.setMode(Y.TRIANGLES);if(Lt.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))sn.renderMultiDraw(Lt._multiDrawStarts,Lt._multiDrawCounts,Lt._multiDrawCount);else{let kn=Lt._multiDrawStarts,ge=Lt._multiDrawCounts,Ln=Lt._multiDrawCount,Ze=ae?M.get(ae).bytesPerElement:1,Pi=Kt.get(It).currentProgram.getUniforms();for(let Hn=0;Hn<Ln;Hn++)Pi.setValue(Y,"_gl_DrawID",Hn),sn.render(kn[Hn]/Ze,ge[Hn])}else if(Lt.isInstancedMesh)sn.renderInstances(xe,un,Lt.count);else if(Ht.isInstancedBufferGeometry){let kn=Ht._maxInstanceCount!==void 0?Ht._maxInstanceCount:1/0,ge=Math.min(Ht.instanceCount,kn);sn.renderInstances(xe,un,ge)}else sn.render(xe,un)};function $e(q,St,Ht,It){D!==null&&q.isNodeMaterial&&D.setObject(It,q),L===!0&&ut.setState(q,Ht,!1),q.transparent===!0&&q.side===Re&&q.forceSinglePass===!1?(q.side=Wn,q.needsUpdate=!0,Ns(q,St,It),q.side=Ys,q.needsUpdate=!0,Ns(q,St,It),q.side=Re):Ns(q,St,It)}this.compile=function(q,St,Ht=null){Ht===null&&(Ht=q),D!==null&&D.renderStart(q,St,Ht),w=st.get(Ht),w.init(St),S.push(w),Ht.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(St.layers)&&(w.pushLight(Lt),Lt.castShadow&&w.pushShadow(Lt))}),q!==Ht&&q.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(St.layers)&&(w.pushLight(Lt),Lt.castShadow&&w.pushShadow(Lt))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),U=this.localClippingEnabled,L=ut.init(this.clippingPlanes,U),L===!0&&ut.setGlobalState(this.clippingPlanes,St),D!==null&&bt.render(w.state.shadowsArray,Ht,St);let It=new Set;return q.traverse(function(Lt){if(!(Lt.isMesh||Lt.isPoints||Lt.isLine||Lt.isSprite))return;let se=Lt.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let ne=se[ue];$e(ne,Ht,St,Lt),It.add(ne)}else $e(se,Ht,St,Lt),It.add(se)}),w=S.pop(),D!==null&&D.renderEnd(),It},this.compileAsync=function(q,St,Ht=null){let It=this.compile(q,St,Ht);return new Promise(Lt=>{function se(){if(It.forEach(function(ue){let ae=Kt.get(ue).currentProgram;(ae===void 0||ae.isReady())&&It.delete(ue)}),It.size===0){Lt(q);return}setTimeout(se,10)}Vt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let In=null;function Ci(q){In&&In(q)}function di(){Qi.stop()}function Io(){Qi.start()}let Qi=new Wp;Qi.setAnimationLoop(Ci),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(q){In=q,Bt.setAnimationLoop(q),q===null?Qi.stop():Qi.start()},Bt.addEventListener("sessionstart",di),Bt.addEventListener("sessionend",Io),this.render=function(q,St){if(St!==void 0&&St.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(q,St);let Ht=Bt.enabled===!0&&Bt.isPresenting===!0,It=$!==null&&(H===null||Ht)&&$.begin(b,H);if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.parent===null&&St.matrixWorldAutoUpdate===!0&&St.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(St),St=Bt.getCamera()),q.isScene===!0&&q.onBeforeRender(b,q,St,H),w=st.get(q,S.length),w.init(St),w.state.textureUnits=he.getTextureUnits(),S.push(w),Z.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),St.isArrayCamera?O.setFromArrayCamera(St):G.setFromProjectionMatrix(Z,Di,St.reversedDepth),U=this.localClippingEnabled,L=ut.init(this.clippingPlanes,U),E=gt.get(q,x.length),E.init(),x.push(E),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let ue=b.xr.getDepthSensingMesh();ue!==null&&Ar(ue,St,-1/0,b.sortObjects)}Ar(q,St,0,b.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(pt,_t),Tt=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Tt&&Yt.addToRenderList(E,q),this.info.autoReset===!0&&this.info.reset(),L===!0&&ut.beginShadows();let Lt=w.state.shadowsArray;if(bt.render(Lt,q,St),L===!0&&ut.endShadows(),(It&&$.hasRenderPass())===!1){let ue=E.opaque,ne=E.transmissive;if(w.setupLights(),St.isArrayCamera){let ae=St.cameras;if(ne.length>0)for(let _e=0,Se=ae.length;_e<Se;_e++){let ke=ae[_e];Rr(ue,ne,q,ke)}Tt&&Yt.render(q);for(let _e=0,Se=ae.length;_e<Se;_e++){let ke=ae[_e];sr(E,q,ke,ke.viewport)}}else ne.length>0&&Rr(ue,ne,q,St),Tt&&Yt.render(q),sr(E,q,St)}H!==null&&F===0&&(he.updateMultisampleRenderTarget(H),he.updateRenderTargetMipmap(H)),It&&$.end(b),q.isScene===!0&&q.onAfterRender(b,q,St),Ot.resetDefaultState(),I=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],he.setTextureUnits(w.state.textureUnits),L===!0&&ut.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Ar(q,St,Ht,It){if(q.visible===!1)return;if(q.layers.test(St.layers)){if(q.isGroup)Ht=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(St);else if(q.isLight)w.pushLight(q),q.castShadow&&w.pushShadow(q);else if(q.isSprite){let ue=St.isArrayCamera?O:G;if(!q.frustumCulled||q.intersectsFrustum(ue)){It&&tt.setFromMatrixPosition(q.matrixWorld).applyMatrix4(Z);let ne=K.update(q),ae=q.material;ae.visible&&E.push(q,ne,ae,Ht,tt.z,null,St)}}else if(q.isMesh||q.isLine||q.isPoints){let ue=St.isArrayCamera?O:G;if(!q.frustumCulled||q.intersectsFrustum(ue)){let ne=K.update(q),ae=q.material;if(It&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),tt.copy(q.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),tt.copy(ne.boundingSphere.center)),tt.applyMatrix4(q.matrixWorld).applyMatrix4(Z)),Array.isArray(ae)){let _e=ne.groups;for(let Se=0,ke=_e.length;Se<ke;Se++){let xe=_e[Se],Fe=ae[xe.materialIndex];Fe&&Fe.visible&&E.push(q,ne,Fe,Ht,tt.z,xe,St)}}else ae.visible&&E.push(q,ne,ae,Ht,tt.z,null,St)}}}let se=q.children;for(let ue=0,ne=se.length;ue<ne;ue++)Ar(se[ue],St,Ht,It)}function sr(q,St,Ht,It){let{opaque:Lt,transmissive:se,transparent:ue}=q;w.setupLightsView(Ht),L===!0&&ut.setGlobalState(b.clippingPlanes,Ht),It&&kt.viewport(rt.copy(It)),Lt.length>0&&Cr(Lt,St,Ht),se.length>0&&Cr(se,St,Ht),ue.length>0&&Cr(ue,St,Ht),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Rr(q,St,Ht,It){if((Ht.isScene===!0?Ht.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[It.id]===void 0){let xe=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[It.id]=new Ei(1,1,{generateMipmaps:!0,type:xe?Yi:gi,minFilter:yr,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let se=w.state.transmissionRenderTarget[It.id],ue=It.viewport||rt;se.setSize(ue.z*b.transmissionResolutionScale,ue.w*b.transmissionResolutionScale);let ne=b.getRenderTarget(),ae=b.getActiveCubeFace(),_e=b.getActiveMipmapLevel();b.setRenderTarget(se),b.getClearColor(k),j=b.getClearAlpha(),j<1&&b.setClearColor(16777215,.5),b.clear(),Tt&&Yt.render(Ht);let Se=b.toneMapping;b.toneMapping=ls;let ke=It.viewport;if(It.viewport!==void 0&&(It.viewport=void 0),w.setupLightsView(It),L===!0&&ut.setGlobalState(b.clippingPlanes,It),Cr(q,Ht,It),he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Fe=0,un=St.length;Fe<un;Fe++){let an=St[Fe],{object:sn,geometry:kn,material:ge,group:Ln}=an;if(ge.side===Re&&sn.layers.test(It.layers)){let Ze=ge.side;ge.side=Wn,ge.needsUpdate=!0,Lo(sn,Ht,It,kn,ge,Ln),ge.side=Ze,ge.needsUpdate=!0,xe=!0}}xe===!0&&(he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se))}b.setRenderTarget(ne,ae,_e),b.setClearColor(k,j),ke!==void 0&&(It.viewport=ke),b.toneMapping=Se}function Cr(q,St,Ht){let It=St.isScene===!0?St.overrideMaterial:null;for(let Lt=0,se=q.length;Lt<se;Lt++){let ue=q[Lt],{object:ne,geometry:ae,group:_e}=ue,Se=ue.material;Se.allowOverride===!0&&It!==null&&(Se=It),ne.layers.test(Ht.layers)&&Lo(ne,St,Ht,ae,Se,_e)}}function Lo(q,St,Ht,It,Lt,se){D!==null&&Lt.isNodeMaterial&&D.setObject(q,Lt),q.onBeforeRender(b,St,Ht,It,Lt,se),q.modelViewMatrix.multiplyMatrices(Ht.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),Lt.onBeforeRender(b,St,Ht,It,q,se),Lt.transparent===!0&&Lt.side===Re&&Lt.forceSinglePass===!1?(Lt.side=Wn,Lt.needsUpdate=!0,b.renderBufferDirect(Ht,St,It,Lt,q,se),Lt.side=Ys,Lt.needsUpdate=!0,b.renderBufferDirect(Ht,St,It,Lt,q,se),Lt.side=Re):b.renderBufferDirect(Ht,St,It,Lt,q,se),q.onAfterRender(b,St,Ht,It,Lt,se)}function Do(q){let St=0;for(let Ht of q)Ht.texture!==null&&St++;return St}function Ns(q,St,Ht){St.isScene!==!0&&(St=mt);let It=Kt.get(q),Lt=w.state.lights,se=w.state.shadowsArray,ue=Lt.state.version,ne=X.getParameters(q,Lt.state,se,St,Ht,w.state.lightProbeGridArray),ae=X.getProgramCacheKey(ne),_e=It.programs;It.environment=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?St.environment:null,It.fog=St.fog;let Se=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap;It.envMap=R.get(q.envMap||It.environment,Se),It.envMapRotation=It.environment!==null&&q.envMap===null?St.environmentRotation:q.envMapRotation,_e===void 0&&(q.addEventListener("dispose",jt),_e=new Map,It.programs=_e,It.programVariants=new Map);let ke=_e.get(ae);if(ke!==void 0){if(It.currentProgram===ke&&It.lightsStateVersion===ue)return Ya(q,ne),ke}else ne.uniforms=X.getUniforms(q),D!==null&&q.isNodeMaterial&&D.build(q,Ht,ne),q.onBeforeCompile(ne,b),ke=X.acquireProgram(ne,ae),_e.set(ae,ke),It.uniforms=ne.uniforms;let xe=It.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(xe.clippingPlanes=ut.uniform),Ya(q,ne),It.needsLights=Za(q),It.lightsStateVersion=ue,It.needsLights&&(xe.ambientLightColor.value=Lt.state.ambient,xe.sunLights.value=Lt.state.sun,xe.sunLightShadows.value=Lt.state.sunShadow,xe.directionalLights.value=Lt.state.directional,xe.directionalLightShadows.value=Lt.state.directionalShadow,xe.spotLights.value=Lt.state.spot,xe.spotLightShadows.value=Lt.state.spotShadow,xe.rectAreaLights.value=Lt.state.rectArea,xe.ltc_1.value=Lt.state.rectAreaLTC1,xe.ltc_2.value=Lt.state.rectAreaLTC2,xe.pointLights.value=Lt.state.point,xe.pointLightShadows.value=Lt.state.pointShadow,xe.hemisphereLights.value=Lt.state.hemi,xe.sunShadowMatrix.value=Lt.state.sunShadowMatrix,xe.sunShadowCascade.value=Lt.state.sunShadowCascade,xe.directionalShadowMatrix.value=Lt.state.directionalShadowMatrix,xe.spotLightMatrix.value=Lt.state.spotLightMatrix,xe.spotLightMap.value=Lt.state.spotLightMap,xe.pointShadowMatrix.value=Lt.state.pointShadowMatrix),It.numLightProbeGrids=Do(w.state.lightProbeGridArray),It.currentProgram=ke,It.uniformsList=null,ke}function kh(q,St,Ht,It,Lt){let se=Kt.get(q),ue=se.currentProgram.id+","+It+","+Lt,ne=se.programVariants.get(ue);return ne===void 0?(ne=Ns(q,St,Ht),se.programVariants.set(ue,ne)):(se.currentProgram=ne,se.uniformsList=null,se.outputColorSpace=It,se.toneMapping=Lt),ne}function Pr(q){if(q.uniformsList===null){let St=q.currentProgram.getUniforms();q.uniformsList=Mo.seqWithValue(St.seq,q.uniforms)}return q.uniformsList}function Ya(q,St){let Ht=Kt.get(q);Ht.outputColorSpace=St.outputColorSpace,Ht.batching=St.batching,Ht.batchingColor=St.batchingColor,Ht.instancing=St.instancing,Ht.instancingColor=St.instancingColor,Ht.instancingMorph=St.instancingMorph,Ht.skinning=St.skinning,Ht.morphTargets=St.morphTargets,Ht.morphNormals=St.morphNormals,Ht.morphColors=St.morphColors,Ht.morphTargetsCount=St.morphTargetsCount,Ht.numClippingPlanes=St.numClippingPlanes,Ht.numIntersection=St.numClipIntersection,Ht.vertexAlphas=St.vertexAlphas,Ht.vertexTangents=St.vertexTangents,Ht.toneMapping=St.toneMapping}function $a(q,St,Ht,It,Lt){St.isScene!==!0&&(St=mt),he.resetTextureUnits();let se=St.fog,ue=It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial?St.environment:null,ne=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Xe.workingColorSpace,ae=It.isMeshStandardMaterial||It.isMeshLambertMaterial&&!It.envMap||It.isMeshPhongMaterial&&!It.envMap,_e=R.get(It.envMap||ue,ae),Se=It.vertexColors===!0&&!!Ht.attributes.color&&Ht.attributes.color.itemSize===4,ke=!!Ht.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),xe=!!Ht.morphAttributes.position,Fe=!!Ht.morphAttributes.normal,un=!!Ht.morphAttributes.color,an=ls;It.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(an=b.toneMapping);let sn=Ht.morphAttributes.position||Ht.morphAttributes.normal||Ht.morphAttributes.color,kn=sn!==void 0?sn.length:0,ge=Kt.get(It),Ln=w.state.lights;if(L===!0&&(U===!0||q!==W)){let dt=q===W&&It.id===I;ut.setState(It,q,dt)}let Ze=!1,Pi=!1;It.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==Ln.state.version||Lt.isBatchedMesh&&ge.batching===!1||!Lt.isBatchedMesh&&ge.batching===!0||Lt.isBatchedMesh&&ge.batchingColor===!0&&Lt._colorsTexture===null||Lt.isBatchedMesh&&ge.batchingColor===!1&&Lt._colorsTexture!==null||Lt.isInstancedMesh&&ge.instancing===!1||!Lt.isInstancedMesh&&ge.instancing===!0||Lt.isSkinnedMesh&&ge.skinning===!1||!Lt.isSkinnedMesh&&ge.skinning===!0||Lt.isInstancedMesh&&ge.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&ge.instancingColor===!1&&Lt.instanceColor!==null||Lt.isInstancedMesh&&ge.instancingMorph===!0&&Lt.morphTexture===null||Lt.isInstancedMesh&&ge.instancingMorph===!1&&Lt.morphTexture!==null||ge.envMap!==_e||It.fog===!0&&ge.fog!==se||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==ut.numPlanes||ge.numIntersection!==ut.numIntersection)||ge.vertexAlphas!==Se||ge.vertexTangents!==ke||ge.morphTargets!==xe||ge.morphNormals!==Fe||ge.morphColors!==un||ge.morphTargetsCount!==kn||ge.numLightProbeGrids!==Do(w.state.lightProbeGridArray)?Ze=!0:(ge.outputColorSpace!==ne||ge.toneMapping!==an)&&(Pi=!0):(Ze=!0,ge.__version=It.version);let Hn=ge.currentProgram;(Ze===!0||Pi===!0)&&(Hn=Pi===!0?kh(It,St,Lt,ne,an):Ns(It,St,Lt),D&&It.isNodeMaterial&&D.onUpdateProgram(It,Hn,ge));let rr=!1,Si=!1,Ii=!1,We=Hn.getUniforms(),Mn=ge.uniforms;if(kt.useProgram(Hn.program)&&(rr=!0,Si=!0,Ii=!0),It.id!==I&&(I=It.id,Si=!0),rr||W!==q){kt.buffers.depth.getReversed()&&q.reversedDepth!==!0&&(q._reversedDepth=!0,q.updateProjectionMatrix()),We.setValue(Y,"projectionMatrix",q.projectionMatrix),We.setValue(Y,"viewMatrix",q.matrixWorldInverse);let xt=We.map.cameraPosition;xt!==void 0&&xt.setValue(Y,Q.setFromMatrixPosition(q.matrixWorld)),Xt.logarithmicDepthBuffer&&We.setValue(Y,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&We.setValue(Y,"isOrthographic",q.isOrthographicCamera===!0),W!==q&&(W=q,Si=!0,Ii=!0)}if(ge.needsLights&&(Ln.state.sunShadowMap.length>0&&We.setValue(Y,"sunShadowMap",Ln.state.sunShadowMap,he),Ln.state.directionalShadowMap.length>0&&We.setValue(Y,"directionalShadowMap",Ln.state.directionalShadowMap,he),Ln.state.spotShadowMap.length>0&&We.setValue(Y,"spotShadowMap",Ln.state.spotShadowMap,he),Ln.state.pointShadowMap.length>0&&We.setValue(Y,"pointShadowMap",Ln.state.pointShadowMap,he)),Lt.isSkinnedMesh){We.setOptional(Y,Lt,"bindMatrix"),We.setOptional(Y,Lt,"bindMatrixInverse");let dt=Lt.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),We.setValue(Y,"boneTexture",dt.boneTexture,he))}Lt.isBatchedMesh&&(We.setOptional(Y,Lt,"batchingTexture"),We.setValue(Y,"batchingTexture",Lt._matricesTexture,he),We.setOptional(Y,Lt,"batchingIdTexture"),We.setValue(Y,"batchingIdTexture",Lt._indirectTexture,he),We.setOptional(Y,Lt,"batchingColorTexture"),Lt._colorsTexture!==null&&We.setValue(Y,"batchingColorTexture",Lt._colorsTexture,he));let J=Ht.morphAttributes;if((J.position!==void 0||J.normal!==void 0||J.color!==void 0)&&nt.update(Lt,Ht,Hn),(Si||ge.receiveShadow!==Lt.receiveShadow)&&(ge.receiveShadow=Lt.receiveShadow,We.setValue(Y,"receiveShadow",Lt.receiveShadow)),(It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial)&&It.envMap===null&&St.environment!==null&&(Mn.envMapIntensity.value=St.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=yb()),Si){if(We.setValue(Y,"toneMappingExposure",b.toneMappingExposure),ge.needsLights&&Hh(Mn,Ii),se&&It.fog===!0&&ct.refreshFogUniforms(Mn,se),ct.refreshMaterialUniforms(Mn,It,ot,it,w.state.transmissionRenderTarget[q.id]),ge.needsLights&&ge.numLightProbeGrids>0){let dt=_,xt=0;for(let At of w.state.lightProbeGridArray)At.texture!==null&&(dt.textures[xt]=At.texture,dt.min[xt]=At.boundingBox.min,dt.max[xt]=At.boundingBox.max,dt.resolution[xt]=At.resolution,dt.intensity[xt]=At.intensity,xt++);for(let At in dt)dt[At].length=xt;Mn.probesSH.value=dt.textures,Mn.probesMin.value=dt.min,Mn.probesMax.value=dt.max,Mn.probesResolution.value=dt.resolution,Mn.probesIntensity.value=dt.intensity}Mo.upload(Y,Pr(ge),Mn,he)}if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(Mo.upload(Y,Pr(ge),Mn,he),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&We.setValue(Y,"center",Lt.center),We.setValue(Y,"modelViewMatrix",Lt.modelViewMatrix),We.setValue(Y,"normalMatrix",Lt.normalMatrix),We.setValue(Y,"modelMatrix",Lt.matrixWorld),It.uniformsGroups!==void 0){let dt=It.uniformsGroups;for(let xt=0,At=dt.length;xt<At;xt++){let Et=dt[xt];Zt.update(Et,Hn),Zt.bind(Et,Hn)}}return Hn}function Hh(q,St){q.ambientLightColor.needsUpdate=St,q.sunLights.needsUpdate=St,q.sunLightShadows.needsUpdate=St,q.directionalLights.needsUpdate=St,q.directionalLightShadows.needsUpdate=St,q.pointLights.needsUpdate=St,q.pointLightShadows.needsUpdate=St,q.spotLights.needsUpdate=St,q.spotLightShadows.needsUpdate=St,q.rectAreaLights.needsUpdate=St,q.hemisphereLights.needsUpdate=St}function Za(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(q,St,Ht){let It=Kt.get(q);It.__autoAllocateDepthBuffer=q.resolveDepthBuffer===!1,It.__autoAllocateDepthBuffer===!1&&(It.__useRenderToTexture=!1),Kt.get(q.texture).__webglTexture=St,Kt.get(q.depthTexture).__webglTexture=It.__autoAllocateDepthBuffer?void 0:Ht,It.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(q,St){let Ht=Kt.get(q);Ht.__webglFramebuffer=St,Ht.__useDefaultFramebuffer=St===void 0},this.setRenderTarget=function(q,St=0,Ht=0){H=q,V=St,F=Ht;let It=null,Lt=!1,se=!1;if(q){let ne=Kt.get(q);if(ne.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer(Y.FRAMEBUFFER,ne.__webglFramebuffer),rt.copy(q.viewport),N.copy(q.scissor),et=q.scissorTest,kt.viewport(rt),kt.scissor(N),kt.setScissorTest(et),I=-1;return}else if(ne.__webglFramebuffer===void 0)he.setupRenderTarget(q);else if(ne.__hasExternalTextures)he.rebindTextures(q,Kt.get(q.texture).__webglTexture,Kt.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let Se=q.depthTexture;if(ne.__boundDepthTexture!==Se){if(Se!==null&&Kt.has(Se)&&(q.width!==Se.image.width||q.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(q)}}let ae=q.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(se=!0);let _e=Kt.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(_e[St])?It=_e[St][Ht]:It=_e[St],Lt=!0):q.samples>0&&he.useMultisampledRTT(q)===!1?It=Kt.get(q).__webglMultisampledFramebuffer:Array.isArray(_e)?It=_e[Ht]:It=_e,rt.copy(q.viewport),N.copy(q.scissor),et=q.scissorTest}else rt.copy(vt).multiplyScalar(ot).round(),N.copy(Rt).multiplyScalar(ot).round(),et=ht;if(Ht!==0&&(It=C),kt.bindFramebuffer(Y.FRAMEBUFFER,It)&&kt.drawBuffers(q,It),kt.viewport(rt),kt.scissor(N),kt.setScissorTest(et),Lt){let ne=Kt.get(q.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne.__webglTexture,Ht)}else if(se){let ne=St;for(let ae=0;ae<q.textures.length;ae++){let _e=Kt.get(q.textures[ae]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+ae,_e.__webglTexture,Ht,ne)}}else if(q!==null&&Ht!==0){let ne=Kt.get(q.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ne.__webglTexture,Ht)}I=-1};function vn(q){let St=Kt.get(q);return(St.__readFormat!==q.format||St.__readType!==q.type)&&(St.__readFormat=q.format,St.__readType=q.type,St.__formatReadable=Xt.textureFormatReadable(q.format),St.__typeReadable=Xt.textureTypeReadable(q.type)),St}this.readRenderTargetPixels=function(q,St,Ht,It,Lt,se,ue,ne=0){if(!(q&&q.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Kt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&ue!==void 0&&(ae=ae[ue]),Array.isArray(ae)&&(ae=ae[0]),ae){let _e=kt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,ae);try{let Se=q.textures[ne],ke=Se.format,xe=Se.type;q.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ne);let Fe=vn(Se);if(Fe.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}St>=0&&St<=q.width-It&&Ht>=0&&Ht<=q.height-Lt&&Y.readPixels(St,Ht,It,Lt,Dt.convert(ke),Dt.convert(xe),se)}finally{kt.bindFramebuffer(Y.READ_FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(q,St,Ht,It,Lt,se,ue,ne=0){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Kt.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&ue!==void 0&&(ae=ae[ue]),Array.isArray(ae)&&(ae=ae[0]),ae)if(St>=0&&St<=q.width-It&&Ht>=0&&Ht<=q.height-Lt){let _e=kt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,ae);let Se=q.textures[ne],ke=Se.format,xe=Se.type;q.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ne);let Fe=vn(Se);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,un),Y.bufferData(Y.PIXEL_PACK_BUFFER,se.byteLength,Y.STREAM_READ),Y.readPixels(St,Ht,It,Lt,Dt.convert(ke),Dt.convert(xe),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),kt.bindFramebuffer(Y.READ_FRAMEBUFFER,_e);let an=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await fp(Y,an,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,un),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,se),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(un),Y.deleteSync(an),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(q,St=null,Ht=0){let It=Math.pow(2,-Ht),Lt=Math.floor(q.image.width*It),se=Math.floor(q.image.height*It),ue=St!==null?St.x:0,ne=St!==null?St.y:0;he.setTexture2D(q,0),kt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,Ht,0,0,ue,ne,Lt,se),kt.unbindTexture()},this.copyTextureToTexture=function(q,St,Ht=null,It=null,Lt=0,se=0){let ue,ne,ae,_e,Se,ke,xe,Fe,un,an=q.isCompressedTexture?q.mipmaps[se]:q.image;if(Ht!==null)ue=Ht.max.x-Ht.min.x,ne=Ht.max.y-Ht.min.y,ae=Ht.isBox3?Ht.max.z-Ht.min.z:1,_e=Ht.min.x,Se=Ht.min.y,ke=Ht.isBox3?Ht.min.z:0;else{let We=Math.pow(2,-Lt);ue=Math.floor(q.width*We),ne=Math.floor(q.height*We),q.isDataArrayTexture?ae=an.depth:q.isData3DTexture?ae=Math.floor(an.depth*We):ae=1,_e=0,Se=0,ke=0}It!==null?(xe=It.x,Fe=It.y,un=It.z):(xe=0,Fe=0,un=0);let sn=Dt.convert(St.format),kn=Dt.convert(St.type),ge;St.isData3DTexture?(he.setTexture3D(St,0),ge=Y.TEXTURE_3D):St.isDataArrayTexture||St.isCompressedArrayTexture?(he.setTexture2DArray(St,0),ge=Y.TEXTURE_2D_ARRAY):(he.setTexture2D(St,0),ge=Y.TEXTURE_2D),kt.activeTexture(Y.TEXTURE0),kt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,St.flipY),kt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,St.premultiplyAlpha),kt.pixelStorei(Y.UNPACK_ALIGNMENT,St.unpackAlignment);let Ln=kt.getParameter(Y.UNPACK_ROW_LENGTH),Ze=kt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Pi=kt.getParameter(Y.UNPACK_SKIP_PIXELS),Hn=kt.getParameter(Y.UNPACK_SKIP_ROWS),rr=kt.getParameter(Y.UNPACK_SKIP_IMAGES);kt.pixelStorei(Y.UNPACK_ROW_LENGTH,an.width),kt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,an.height),kt.pixelStorei(Y.UNPACK_SKIP_PIXELS,_e),kt.pixelStorei(Y.UNPACK_SKIP_ROWS,Se),kt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ke);let Si=q.isDataArrayTexture||q.isData3DTexture,Ii=St.isDataArrayTexture||St.isData3DTexture;if(q.isDepthTexture){let We=Kt.get(q),Mn=Kt.get(St),J=Kt.get(We.__renderTarget),dt=Kt.get(Mn.__renderTarget);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,J.__webglFramebuffer),kt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let xt=0;xt<ae;xt++)Si&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.get(q).__webglTexture,Lt,ke+xt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.get(St).__webglTexture,se,un+xt)),Y.blitFramebuffer(_e,Se,_e+ue,Se+ne,xe,Fe,xe+ue,Fe+ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),kt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Lt!==0||q.isRenderTargetTexture||Kt.has(q)){let We=Kt.get(q),Mn=Kt.get(St);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,P),kt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,B);for(let J=0;J<ae;J++)Si?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,We.__webglTexture,Lt,ke+J):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,We.__webglTexture,Lt),Ii?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Mn.__webglTexture,se,un+J):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mn.__webglTexture,se),Lt!==0?Y.blitFramebuffer(_e,Se,_e+ue,Se+ne,xe,Fe,xe+ue,Fe+ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ii?Y.copyTexSubImage3D(ge,se,xe,Fe,un+J,_e,Se,ue,ne):Y.copyTexSubImage2D(ge,se,xe,Fe,_e,Se,ue,ne);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),kt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ii?q.isDataTexture||q.isData3DTexture?Y.texSubImage3D(ge,se,xe,Fe,un,ue,ne,ae,sn,kn,an.data):St.isCompressedArrayTexture?Y.compressedTexSubImage3D(ge,se,xe,Fe,un,an.width,an.height,ae,sn,an.data):Y.texSubImage3D(ge,se,xe,Fe,un,ue,ne,ae,sn,kn,an):q.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,se,xe,Fe,ue,ne,sn,kn,an.data):q.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,se,xe,Fe,an.width,an.height,sn,an.data):Y.texSubImage2D(Y.TEXTURE_2D,se,xe,Fe,ue,ne,sn,kn,an);kt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ln),kt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ze),kt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Pi),kt.pixelStorei(Y.UNPACK_SKIP_ROWS,Hn),kt.pixelStorei(Y.UNPACK_SKIP_IMAGES,rr),se===0&&St.generateMipmaps===!0&&St.mipmapsAutoUpdate===!0&&Y.generateMipmap(ge),kt.unbindTexture()},this.initRenderTarget=function(q){Kt.get(q).__webglFramebuffer===void 0&&he.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?he.setTextureCube(q,0):q.isData3DTexture?he.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?he.setTexture2DArray(q,0):he.setTexture2D(q,0),kt.unbindTexture()},this.resetState=function(){V=0,F=0,H=null,kt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};var em={type:"change"},bf={type:"start"},im={type:"end"},gh=new Ss,nm=new ri,vb=Math.cos(70*Rn.DEG2RAD),On=new lt,xi=2*Math.PI,Qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vf=1e-6,xh=class extends Ea{constructor(t,e=null){super(t,e),this.state=Qe.NONE,this.target=new lt,this.cursor=new lt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xs.ROTATE,MIDDLE:Xs.DOLLY,RIGHT:Xs.PAN},this.touches={ONE:qs.ROTATE,TWO:qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new lt,this._lastQuaternion=new oi,this._lastTargetPosition=new lt,this._quat=new oi().setFromUnitVectors(t.up,new lt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ws,this._sphericalDelta=new Ws,this._scale=1,this._panOffset=new lt,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new lt,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sb.bind(this),this._onPointerDown=bb.bind(this),this._onPointerUp=Mb.bind(this),this._onContextMenu=Pb.bind(this),this._onMouseWheel=Tb.bind(this),this._onKeyDown=Ab.bind(this),this._onTouchStart=Rb.bind(this),this._onTouchMove=Cb.bind(this),this._onMouseDown=wb.bind(this),this._onMouseMove=Eb.bind(this),this._interceptControlDown=Ib.bind(this),this._interceptControlUp=Lb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Qe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(em),this.update(),this.state=Qe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;On.copy(e).sub(this.target),On.applyQuaternion(this._quat),this._spherical.setFromVector3(On),this.autoRotate&&this.state===Qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xi:n>Math.PI&&(n-=xi),s<-Math.PI?s+=xi:s>Math.PI&&(s-=xi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(On.setFromSpherical(this._spherical),On.applyQuaternion(this._quatInverse),e.copy(this.target).add(On),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=On.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new lt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new lt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=On.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(gh.origin.copy(this.object.position),gh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gh.direction))<vb?this.object.lookAt(this.target):(nm.setFromNormalAndCoplanarPoint(this.object.up,this.target),gh.intersectPlane(nm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vf||this._lastTargetPosition.distanceToSquared(this.target)>vf?(this.dispatchEvent(em),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xi/60*this.autoRotateSpeed*t:xi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){On.setFromMatrixColumn(e,0),On.multiplyScalar(-t),this._panOffset.add(On)}_panUp(t,e){this.screenSpacePanning===!0?On.setFromMatrixColumn(e,1):(On.setFromMatrixColumn(e,0),On.crossVectors(this.object.up,On)),On.multiplyScalar(t),this._panOffset.add(On)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;On.copy(s).sub(this.target);let r=On.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xi*this._rotateDelta.x/e.clientHeight),this._rotateUp(xi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xi*this._rotateDelta.x/e.clientHeight),this._rotateUp(xi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Mb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(im),this.state=Qe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function wb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Qe.DOLLY;break;case Xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}break;case Xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(bf)}function Eb(i){switch(this.state){case Qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Tb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Qe.NONE||(i.preventDefault(),this.dispatchEvent(bf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(im))}function Ab(i){this.enabled!==!1&&this._handleKeyDown(i)}function Rb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qs.ROTATE:if(this.enableRotate===!1){this.state=Qe.NONE;break}this._handleTouchStartRotate(i),this.state=Qe.TOUCH_ROTATE;break;case qs.PAN:if(this.enablePan===!1){this.state=Qe.NONE;break}this._handleTouchStartPan(i),this.state=Qe.TOUCH_PAN;break;default:this.state=Qe.NONE}break;case 2:switch(this.touches.TWO){case qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Qe.TOUCH_DOLLY_PAN;break;case qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Qe.TOUCH_DOLLY_ROTATE;break;default:this.state=Qe.NONE}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(bf)}function Cb(i){switch(this._trackPointer(i),this.state){case Qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Qe.NONE}}function Pb(i){this.enabled!==!1&&i.preventDefault()}function Ib(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ce={w:1316,d:944},js=-28,gn=205,yh=260,vh=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862],[556,579,607.5,616]],Sr=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Mr=[{id:"wejsciowe",hinge:[792.5,867],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],Ks={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},qn=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],_i=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],rm=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],Ba={room:"wc",rect:[936.5,579.4,954.1,667],h:120},yi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},ei={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},je={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},nn={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Fn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[32.5,461.5,122.5,551.5],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},Yn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},niche:[698.5,862,798,867],mats:{leaves:[710,584,788,626],entrance:[705.5,812,784.5,866.5]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},za={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},bh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},To=13026241,cn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:To}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},fs={walls:[{n:"w",at:1284,span:[426.5,579],color:To,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:To},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},floorPlant:{x:1200,y:624,r:42,h:82,leaves:34,blooms:4},pendants:{step:32,z:186,power2:.62,power1:.31}},on={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:To},{n:"e",at:965.5,span:[579,912],color:To},{n:"n",at:912,span:[965.5,1284],color:To,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:224,mid:189,depth:37},towerH:224,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:224},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},om=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Sh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],am=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],sm=(([i,,t])=>(i+t)/2)(qn.find(i=>i.id==="salon").rect),Xn={x:[sm-200,sm+200],depth:400,top:js+14,board:14,gap:.5,thick:2.5},Sf=Array.from({length:Math.floor(Xn.depth/(Xn.board+Xn.gap))},(i,t)=>{let e=-Xn.gap-t*(Xn.board+Xn.gap);return[e-Xn.board,e]}),ka={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,js,2]],skirting:8},hi={over:60,soffit:yh,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},Tn={x0:383.5,x1:932.5,y:894},_h=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),wr=(()=>{let i=hi.over/2,t=_h(-i,Ce.w+i,4),e=-i,n=Ce.d+i,s=Ce.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),lm=(()=>{let t=Ce.d+15,e=Tn.y+15,n=Tn.x1-15,s=Tn.x0+15;return[..._h(Ce.w+15,n,9).map(r=>({x:r,y:t})),..._h(n,s,12).map(r=>({x:r,y:e})),..._h(s,-15,9).map(r=>({x:r,y:t}))]})(),Mh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=hi.over+3,e=[[-t,-t],[Ce.w+t,-t],[Ce.w+t,Ce.d+t],[-t,Ce.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),Zi=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Ha=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],wh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Pe[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Pe[n]=Pe[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Vn(i,t,e,n){let s=new Sa(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),pe),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),pe),s.intensity=l,s.shadow.needsUpdate=!0}}}function Eh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var Mf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Dn(n);return s.colorSpace=pe,s.anisotropy=8,s};function cm({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,A,D,C,P,B,V)=>i(new Te(b,A,D,28),C,P,B+D/2,V),c=(b,A,D,C,P,B=1,V=1,F=1)=>i(new Ae(b,24,16).scale(B,V,F),A,D,C,P),h=(b,A,D,C,[P,B],V,F,H)=>{let I=[];for(let rt=0;rt<C;rt++){let N=r()*Math.PI*2,et=P+r()*(B-P),k=V*(.2+r()*.8),j=-Math.sin(N),z=Math.cos(N),it=ot=>[b+Math.cos(N)*(1+k*ot*ot),A+et*(ot-.18*ot*ot*k/V),D+Math.sin(N)*(1+k*ot*ot)];for(let ot=0;ot<5;ot++){let pt=it(ot/5),_t=it((ot+1)/5),vt=F*(1-ot/5),Rt=F*(1-(ot+1)/5),ht=[pt[0]-j*vt,pt[1],pt[2]-z*vt],G=[pt[0]+j*vt,pt[1],pt[2]+z*vt],O=[_t[0]+j*Rt,_t[1],_t[2]+z*Rt],L=[_t[0]-j*Rt,_t[1],_t[2]-z*Rt];I.push(...ht,...G,...O,...ht,...O,...L)}}let W=new ze;W.setAttribute("position",new de(I,3)),W.computeVertexNormals(),i(W,H)},u=n(5073724,{side:Re}),f=n(3360570,{side:Re}),[d,p,v,m]=yi.shelf.rect,[g,y,T]=yi.shelf.trays.map(b=>b+1),_=(p+m)/2;{let b=v-11;a(6,5,12,o,b,T,_),h(b,T+11,_,70,[38,72],13,.45,u);for(let[A,D,C]of[[7,-8,74],[-10,-4,70]])e([b,T+11,_],[b+A,T+C-8,_+D],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+A*1.08,T+C,_+D*1.08,1,3.6,1)}{let b=d+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,T,_-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,T,_-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,T+12,_-3)}t([d+5,p+3,v-5,m-3],y,y+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(d+v)/2,y+.8,_),h((d+v)/2,y+7.5,_,26,[6,10],5,.8,f);{let b=d+9,A=_-5;a(3.2,2.8,5,o,b,g,A),e([b,g+5,A],[b+1,g+13,A],.3,u);for(let[D,C,P]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+D,g+C,A+P,1,.7,1),c(.8,n(11026268),b+D,g+C+1,A+P)}{let b=v-9,A=_+3;a(3.6,3.6,.6,o,b,g,A),i(new ln(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,A),c(5,n(3422011,{roughness:1}),b,g+4.9,A,1,.9,1)}{let{rect:[b,,A,D],top:C}=yi.vanity,P=(b+A)/2+12,B=D-5,V=new le({roughness:.3,map:Mf(256,256,(F,H,I)=>{F.fillStyle="#19181a",F.fillRect(0,0,H,I);for(let W=0;W<7;W++){let rt=r()*H,N=r()*I;F.beginPath(),F.moveTo(rt,N);for(let et=0;et<6;et++)F.lineTo(rt+=(r()-.3)*50,N+=(r()-.4)*50);F.strokeStyle=W%3?"#b98f45":"#d8d2c8",F.lineWidth=1.5+r()*2.5,F.stroke()}})});a(3.4,3.4,13,V,P,C,B),a(1.4,1.4,2,l,P,C+13,B),a(.5,.5,3,l,P,C+15,B),e([P,C+18,B+1],[P,C+17.6,B-4],.6,l)}let[E,w,x]=Ba.rect,S=Ba.h,$=(E+x)/2;{let b=w+11;a(6.2,6.2,9,l,$,S,b),a(6.5,6.5,2,l,$,S+8,b);let A=S+10;t([$-3,b-3,$+3,b+3],A+.4,A+3.5,n(12618302,{roughness:.4})),t([$-3.4,b-3.4,$+3.4,b+3.4],A,A+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),$,A+8.5,b);for(let[D,C]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([$,A+3,b],[$+D,A+22,b+C],.22,n(12618318))}{let b=w+26,A=42,D=20,C=x-7,P=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[A,9.5],[31,2],[31,6]],B=new be(P.map(W=>new Ft(...W))),V=W=>W.rotateY(-Math.PI/2),F=n(12853279,{roughness:.5});i(V(new Oe(B,{depth:2,bevelEnabled:!1})),F,C,S,b),t([C-2,b+3,C,b+7],S,S+7,F),t([C-2,b+26,C,b+30],S,S+7,F);let H=new le({transparent:!0,roughness:.6,depthWrite:!1,map:Mf(840,400,W=>{W.textAlign="center",W.lineJoin="round",W.strokeStyle="#c4201f",W.fillStyle="#f4efe8",W.font="italic bold 170px Georgia, serif",W.lineWidth=34,W.strokeText("Santa",330,142),W.fillText("Santa",330,142),W.font="bold 84px Arial, sans-serif",W.fillText("Stop here!",350,228)})});i(V(new Ge(A,D)),H,C-2.15,S+D/2,b+A/2).castShadow=!1;let I=n(16447212,{roughness:.3});for(let[W,rt]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,I,C-2.3,S+rt,b+W)}{let{y:b,z:A,w:D,h:C}=yi.wallArt,P=yi.room[0]+.5,B=new le({roughness:.8,map:Mf(520,560,(H,I,W)=>{H.fillStyle="#27474a",H.fillRect(0,0,I,W),H.fillStyle="#d9bd8e",H.fillRect(10,10,I-20,W-20);let rt=(k,j,z,it)=>{H.fillStyle=it;for(let ot of[0,Math.PI/4])H.save(),H.translate(k,j),H.rotate(ot),H.fillRect(-z,-z,2*z,2*z),H.restore()},N=46;for(let k=36;k<I-20;k+=N*.96)for(let j=36;j<W-20;j+=N*.97){if(k>80&&k<I-80&&j>80&&j<W-80)continue;let z=(Math.round(k/N)+Math.round(j/N))%2;rt(k,j,13,z?"#1f5a60":"#8a6a45"),rt(k,j,6,"#e7d1a8")}H.fillStyle="#e6cfa4",H.fillRect(74,74,I-148,W-148),H.strokeStyle="#9c7a4d",H.lineWidth=3,H.strokeRect(74,74,I-148,W-148);for(let k=130;k<W-100;k+=34)H.beginPath(),H.moveTo(78,k),H.lineTo(I-78,k),H.globalAlpha=.35,H.stroke(),H.globalAlpha=1;let et=I/2;H.beginPath(),H.moveTo(et-72,W-118),H.lineTo(et-72,250),H.arc(et,250,72,Math.PI,0),H.lineTo(et+72,W-118),H.closePath(),H.fillStyle="#b4c1c7",H.fill(),H.lineWidth=12,H.strokeStyle="#2c2a28",H.stroke(),H.fillStyle="#6b4c2c",H.font="bold 34px Georgia, serif",H.textAlign="center",H.fillText("TUNISIA",et,W-84)})}),V=H=>H*D/520,F=n(11571039);t([P,b-D/2,P+1.2,b+D/2],A-C/2,A+C/2,F),i(new Ge(D,C).rotateY(Math.PI/2),B,P+1.3,A,b).castShadow=!1,t([P+1.2,b-V(115),P+3.4,b+V(115)],A+C/2-V(150),A+C/2-V(112),n(3116966,{roughness:.6}));for(let[H,I]of[[-1,10119740],[1,2382430]]){let W=i(new Ne(.4,V(250),V(72)).translate(0,0,H*V(36)),n(I),P+1.6,A-V(52),b+H*V(76));W.rotation.y=H*1.05}}}var Db=Array.from({length:13},(i,t)=>new oe().setHSL(t/12,1,.55)),Nb=.62,Ub=34;function hm({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(z,it)=>{let ot=t(z,it);return r.has(ot)||r.set(ot,ot.clone()),r.get(ot)},l=new ve;l.userData.tap=["surface","wc"],i.add(l);let a=(z,it,ot=0,pt=0,_t=0,vt=l)=>{let Rt=new He(z,it);return Rt.position.set(ot,pt,_t),Rt.castShadow=Rt.receiveShadow=!0,vt.add(Rt),Rt},c=([z,it,ot,pt],_t,vt,Rt,ht)=>a(new Ne(ot-z,vt-_t,pt-it),Rt,(z+ot)/2,(_t+vt)/2,(it+pt)/2,ht),h=([z,it,ot,pt],[_t,vt,Rt,ht],G,O,L)=>{let U=new be([[z,-it],[ot,-it],[ot,-pt],[z,-pt]].map(Z=>new Ft(...Z)));return U.holes.push(new Sn([[_t,-vt],[Rt,-vt],[Rt,-ht],[_t,-ht]].map(Z=>new Ft(...Z)))),a(new Oe(U,{depth:O-G,bevelEnabled:!1}).rotateX(-Math.PI/2),L,0,G)},u=(z,it,ot,pt,_t)=>{let vt=new lt(...z),Rt=new lt(...it),ht=a(new Te(ot,ot,vt.distanceTo(Rt),12),pt,0,0,0,_t);return ht.position.copy(vt).add(Rt).multiplyScalar(.5),ht.quaternion.setFromUnitVectors(new lt(0,1,0),Rt.sub(vt).normalize()),ht},f=o(15987180,{roughness:.25}),d=o(13225168,{roughness:.25,metalness:.35}),p=o(1776413,{roughness:.5});{let{wall:z,y:it,len:ot,width:pt,top:_t}=yi.toilet,vt=[],Rt=ot*.45;vt.push([0,-pt*.46]);for(let tt=0;tt<=24;tt++){let mt=-Math.PI/2+Math.PI*tt/24;vt.push([Rt+Math.cos(mt)*(ot-Rt),Math.sin(mt)*pt/2])}vt.push([0,pt*.46]);let ht=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[_t-5,.97,.98]],G=vt.length,O=[],L=[];for(let[tt,mt,Tt]of ht)for(let[ft,Y]of vt)O.push(z-ft*mt,tt,it+Y*Tt);for(let tt=0;tt<ht.length-1;tt++)for(let mt=0;mt<G;mt++){let Tt=tt*G+mt,ft=tt*G+(mt+1)%G;L.push(Tt,ft,Tt+G,ft,ft+G,Tt+G)}for(let tt=1;tt<G-1;tt++)L.push(0,tt+1,tt);let U=new ze;U.setAttribute("position",new de(O,3)),U.setIndex(L),U.computeVertexNormals(),a(U,o(15987180,{roughness:.25,side:Re}));let Z=(tt,mt,Tt)=>a(new Oe(new be(vt.map(([ft,Y])=>new Ft(z-1.5-ft*tt,-(it+Y*tt)))),{depth:Tt,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,mt);Z(.96,_t-4.4,1.2),Z(.97,_t-1.6,1.4);let Q=yi.flush;c([z-1,it-Q.w/2,z,it+Q.w/2],Q.z-Q.h/2,Q.z+Q.h/2,d),c([z-1.5,it-Q.w/2+2,z-1,it+2.6],Q.z-Q.h/2+2,Q.z+Q.h/2-2,p),c([z-1.5,it+3.2,z-1,it+Q.w/2-2],Q.z-Q.h/2+2,Q.z+Q.h/2-2,p)}{let{rect:[z,it,ot,pt],bottom:_t,top:vt}=yi.vanity,Rt=(z+ot)/2,ht=[z+5,it+4.5,ot-5,pt-10],G=o(3420984,{roughness:.3});h([z+1,it+1,ot-1,pt],ht,_t,vt-4,G),h([z,it,ot,pt],ht,vt-4,vt,f);let O=new Ne(ht[2]-ht[0],11,ht[3]-ht[1]);a(O,o(15987180,{roughness:.25,side:Wn}),(ht[0]+ht[2])/2,vt-5.6,(ht[1]+ht[3])/2).castShadow=!1,a(new Te(2.6,2.6,.8,24),d,Rt,vt-10.6,(ht[1]+ht[3])/2),c([z+1,it+.8,ot-1,it+1.1],vt-16.3,vt-15.7,p),u([Rt-8,vt-19,it-1],[Rt+8,vt-19,it-1],.6,d);for(let L of[-7,7])u([Rt+L,vt-19,it-1],[Rt+L,vt-19,it+1],.4,d);a(new Te(2.2,2.4,9,20),d,Rt,vt+4.5,pt-5),u([Rt,vt+6,pt-5],[Rt,vt+5,pt-16],1.1,d),u([Rt,vt+9.5,pt-5],[Rt,vt+12,pt-11],.8,d)}{let{rect:[z,it,ot,pt],h:_t,trays:vt}=yi.shelf,Rt=o(13082472,{roughness:.6}),ht=1.8;for(let G of[z,ot-ht])c([G,it,G+ht,it+ht],0,_t-ht,Rt),c([G,pt-ht,G+ht,pt],0,_t-ht,Rt),c([G,it,G+ht,pt],_t-ht,_t,Rt);for(let G of vt){let O=[z+ht,it+1,ot-ht,pt-1];c(O,G,G+1,p),h(O,[O[0]+1,O[1]+1,O[2]-1,O[3]-1],G+1,G+6,p)}}let v=new ve;v.userData.tap=["lamp","lustro_wc"],v.userData.wall=[1,yi.mirror.wall],i.add(v);let{x:m,z:g,r:y,hook:T,wall:_}=yi.mirror,E=y-2.6,w=E-.7,x=2.4,S=5,$=z=>z.rotateY(Math.PI);a(new Te(y-.6,y-.6,x-.2,64).rotateX(Math.PI/2),p,m,g,_-x/2,v),a($(new Xi(E,96)),o(11846087,{roughness:.12}),m,g,_-x,v);let b=new be().absarc(0,0,y,0,Math.PI*2);b.holes.push(new Sn().absarc(0,0,E,0,Math.PI*2,!0)),a(new Oe(b,{depth:S-x+.2,bevelEnabled:!1,curveSegments:64}),p,m,g,_-S,v);let A=new Te(w,E,S-x-.3,96,1,!0).rotateX(Math.PI/2);A.setAttribute("color",new de(new Float32Array(A.attributes.position.count*3).fill(1),3)),a(A,new rn({vertexColors:!0,toneMapped:!1,side:Re}),m,g,_-(S+x)/2+.1,v).castShadow=!1;for(let z of[-1,1])u([m,T,_-1.5],[m+z*y*.86,g+y*.5,_-1.5],.6,p,v);a(new Te(2.4,2.4,4,24).rotateX(Math.PI/2),p,m,T,_-2,v);let D=document.createElement("canvas");D.width=D.height=256;let C=D.getContext("2d"),P=new Dn(D);P.colorSpace=pe;let B=new He($(new Xi(w,96)),new rn({map:P,transparent:!0,depthWrite:!1,toneMapped:!1}));B.position.set(m,g,_-x-.15),v.add(B);let V=(z,it,ot=1)=>{let pt=it?[new oe().setRGB(...it.map(L=>L/255),pe)]:Db,_t=L=>{let U=L*(pt.length-1),Z=Math.min(Math.floor(U),Math.max(0,pt.length-2));return pt.length===1?pt[0]:pt[Z].clone().lerp(pt[Z+1],U-Z)},vt=A.attributes.color,Rt=A.attributes.position,ht=new oe(14276562);for(let L=0;L<vt.count;L++){let U=z?_t((Math.atan2(Rt.getY(L),Rt.getX(L))/(2*Math.PI)+1)%1):ht;vt.setXYZ(L,U.r,U.g,U.b)}if(vt.needsUpdate=!0,B.visible=z,!z)return;C.globalCompositeOperation="source-over",C.clearRect(0,0,256,256);let G=C.createConicGradient(Math.PI,128,128);for(let L=0;L<=12;L++)G.addColorStop(L/12,`#${_t(L/12).getHexString()}`);C.fillStyle=G,C.fillRect(0,0,256,256),C.globalCompositeOperation="destination-in";let O=C.createRadialGradient(128,128,0,128,128,128);O.addColorStop(0,"rgba(0,0,0,.03)"),O.addColorStop(.55,"rgba(0,0,0,.12)"),O.addColorStop(.82,"rgba(0,0,0,.42)"),O.addColorStop(1,"rgba(0,0,0,1)"),C.fillStyle=O,C.fillRect(0,0,256,256),B.material.opacity=.35+.65*ot,P.needsUpdate=!0};V(!1),cm({add:a,box:c,rod:u,mat:o});let{x:F,y:H,r:I}=yi.plafon,W=new le({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),rt=a(new Te(I,I-1.5,6,48),W,F,e-4,H);rt.castShadow=!1,rt.userData.tap=["room","wc"];let N=a(new ln(I,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),F,e-1,H);N.castShadow=!1,N.userData.tap=["room","wc"];let et=Vn(i,F,e-12,H),k=Eh(()=>[...r.values(),...s]);return{setLamp:V,setPlafon:(z,it,ot=1)=>{et.set(z,it,Ub*(.3+.7*ot)),k(z?n.eye("wc",1/Nb-1):1),W.emissive.setRGB(...it.map(pt=>pt/255),pe),W.emissiveIntensity=z?.6+.6*ot:0,W.opacity=z?.8:.45},refreshShadows:et.refresh}}var Ga=new lt;function Oi(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;Ga.copy(t),Ga[n]=0,Ga.normalize();let c=.5*o/(o+l),h=1-Ga.angleTo(i)/a;return Math.sign(Ga[e])===1?h*c:l/(o+l)+c+c*(1-h)}var ds=class i extends Ne{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new lt,c=new lt,h=new lt(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new lt,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[y+0]=Oi(v,c,"z","y",r,n),d[y+1]=1-Oi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Oi(v,c,"z","y",r,n),d[y+1]=1-Oi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Oi(v,c,"x","z",r,t),d[y+1]=Oi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Oi(v,c,"x","z",r,t),d[y+1]=1-Oi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Oi(v,c,"x","y",r,t),d[y+1]=1-Oi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Oi(v,c,"x","y",r,t),d[y+1]=1-Oi(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function um(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var fm=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Ve=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Dn(n);return s.colorSpace=pe,s.anisotropy=8,s},Ob={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Ri=new rn({colorWrite:!1,depthWrite:!1});function ni({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(A,D)=>{let C=t(A,D);return s.has(C)||s.set(C,C.clone()),s.get(C)},l=(A,D={})=>{let C=new le({map:A,emissiveMap:A,emissive:0,roughness:.95,...D});return r.push(C),C},a=new ve;a.userData.tap=["surface",n],i.add(a);let c=(A,D,C=0,P=0,B=0,V=a)=>{let F=new He(A,D);return F.position.set(C,P,B),F.castShadow=F.receiveShadow=!0,V.add(F),F},h=(...A)=>{for(let D of A)D.userData.tap=["room",n],D.castShadow=!1},u=([A,D,C,P],B,V,F,H=0,I=a)=>c(H?new ds(C-A,V-B,P-D,4,H):new Ne(C-A,V-B,P-D),F,(A+C)/2,(B+V)/2,(D+P)/2,I),f=(A,D,C,P,B,V,F,H)=>c(new Te(A,D,C,28),P,B,V+C/2,F,H),d=(A,D,C,P,B)=>{let V=new lt(...A),F=new lt(...D),H=c(new Te(C,C,V.distanceTo(F),8),P,0,0,0,B);return H.position.copy(V).add(F).multiplyScalar(.5),H.quaternion.setFromUnitVectors(new lt(0,1,0),F.sub(V).normalize()),H},p=(A,D,C,P,B,V,F,H)=>{let I=new Ae(1,40,24),W=I.attributes.position,rt=et=>Math.sign(et)*Math.abs(et)**.45;for(let et=0;et<W.count;et++){let k=W.getX(et),j=W.getY(et),z=W.getZ(et),it=Math.hypot(k,z)||1,ot=Math.max(Math.abs(k),Math.abs(z))/it||1,pt=k/it*it**.6/ot**.8,_t=z/it*it**.6/ot**.8;W.setXYZ(et,pt*A/2,rt(j)*Math.abs(j)**.35*C/2,_t*D/2),I.attributes.uv.setXY(et,pt/2+.5,_t/2+.5)}I.computeVertexNormals();let N=c(I,P,B,V,F);return N.rotation.z=H,N},v=([A,D,C,P],B,V,F,H,I,W)=>{let rt=(k,j,z)=>{let it=new k,[ot,pt,_t,vt]=[A+j,D+j,C-j,P-j];return it.moveTo(ot+z,pt),it.lineTo(_t-z,pt),it.quadraticCurveTo(_t,pt,_t,pt+z),it.lineTo(_t,vt-z),it.quadraticCurveTo(_t,vt,_t-z,vt),it.lineTo(ot+z,vt),it.quadraticCurveTo(ot,vt,ot,vt-z),it.lineTo(ot,pt+z),it.quadraticCurveTo(ot,pt,ot+z,pt),it},N=(k,j,z)=>c(new Oe(k,{depth:z-j,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),W,0,z,0);N(rt(be,.4,I),B,F);let et=rt(be,0,I);return et.holes.push(rt(Sn,H,Math.max(I-H*.4,1))),N(et,B,V)},m=A=>{let D=o(_i.find(C=>C.id===n)?.floor==="panel"?12237498:12169896,{roughness:.7});for(let{n:C,at:P,span:[B,V],open:F,color:H,tile:I,joint:W=B}of A){let rt=I||o(H,{roughness:.95,side:Re}),N=F?.[3]||0,et=C==="n"||C==="s",k=C==="s"||C==="e"?1:-1,j=e-.2,z=[[B,0]];F&&!N&&z.push([F[0],0],[F[0],F[2]??gn],[F[1],F[2]??gn],[F[1],0]),z.push([V,0],[V,j],[B,j]);let it=Z=>Z.map(Q=>new Ft(...Q)),ot=new be(it(z));N&&ot.holes.push(new Sn(it([[F[0],N],[F[0],F[2]],[F[1],F[2]],[F[1],N]])));let pt=new Ui(ot),{position:_t,normal:vt,uv:Rt}=pt.attributes,ht=P+k*.4;for(let Z=0;Z<_t.count;Z++){let Q=_t.getX(Z),tt=_t.getY(Z);I&&Rt.setXY(Z,(Q-W)/I.userData.w,tt/I.userData.h),et?(_t.setXYZ(Z,Q,tt,ht),vt.setXYZ(Z,0,0,k)):(_t.setXYZ(Z,ht,tt,Q),vt.setXYZ(Z,k,0,0))}(C==="n"||C==="e")&&pt.index.array.reverse();let G=[et?1:0,P],O=c(pt,rt);O.castShadow=!1,O.userData.wall=G;let L=(Z,Q,tt,mt,Tt,ft)=>{let[Y,qt]=[P,P+k*tt].sort((Xt,kt)=>Xt-kt),Vt=u(et?[Z,Y,Q,qt]:[Y,Z,qt,Q],mt,Tt,ft);Vt.castShadow=!1,Vt.userData.wall=G};if(L(B,V,2.5,e-5,e-.3,o(15855596,{roughness:.45})),I)continue;let U=8;for(let[Z,Q]of F&&!N?[[B,F[0]-U],[F[1]+U,V]]:[[B,V]])Q>Z&&L(Z,Q,1.4,.3,6,D)}},g=(A,D,C,P)=>c(new Oe(new be(A.map(B=>new Ft(...B))),{depth:C-D,bevelEnabled:!1}).rotateX(Math.PI/2),P,0,C,0),y=(A,D,C,P,B,V,F,H,I=1.5)=>{let W=A==="s"||A==="e"?1:-1,rt=A==="s"||A==="n",[N,et]=[D+W*.5,D+W*2].sort((z,it)=>z-it);u(rt?[C-B/2,N,C+B/2,et]:[N,C-B/2,et,C+B/2],P-V/2,P+V/2,F);let k=new Ge(B-2*I,V-2*I).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[A]),j=D+W*2.1;c(k,H,rt?C:j,P,rt?j:C).castShadow=!1},T=(A,D)=>{let C=new ve;return C.userData.wall=[A,D],a.add(C),C},_=({rod:[A,D],z:C,span:[P,B],bottom:V},F,H,I,W)=>{let rt=T(1,F),N=F+H*9,et=C-9,k=(et-V)/3;d([A,C,N],[D,C,N],1.1,W,rt);for(let j of[A,D])c(new Ae(2.4,14,10),W,j,C,N,rt);for(let j=0;j<9;j++){let z=P+3+(B-P-6)*j/8;u([z-2.5,N-1.3,z+2.5,N+1.3],et-.5,C+1.3,I,0,rt)}for(let j=0;j<3;j++)u([P,N-.6-j*.5,B,N+.6+j*.5],et-(j+1)*k+.4,et-j*k,I,0,rt);u([P,N-2.6,B,N+2.6],V-3,V+4,I,1.2,rt)},E=(A,D,C)=>{u([A-3,C-11,A+3,C+11],D,D+7.6,o(15855596,{roughness:.45}),1);let P=Ve(128,40,()=>{});c(new Ge(20,6).rotateY(Math.PI/2),new rn({map:P,toneMapped:!1}),A+3.1,D+3.8,C).castShadow=!1;let B=(V,F)=>{let H=P.image.getContext("2d");H.fillStyle="#05070c",H.fillRect(0,0,128,40),H.fillStyle="#31b8ff",[...fm(V,F)].forEach((I,W)=>[...Ob[I]].forEach((rt,N)=>rt==="1"&&H.fillRect(16+W*20+N%3*5,7+Math.floor(N/3)*5,4,4))),H.fillStyle="#ff4a3d",H.fillRect(100,34,18,3),P.needsUpdate=!0};return B(12,0),B},w=(A,D,C,P,B=29)=>{for(let V=0;V<5;V++){let F=V*1.2566+.3,H=A+Math.cos(F)*B,I=D+Math.sin(F)*B;d([A,12,D],[H,7.5,I],1.8,C),c(new Ae(3,12,10),P,H,3.4,I)}f(2.4,2.4,32,C,A,10,D)},x=()=>[...s.values(),...r],S;return{track:A=>(r.push(A),A),group:a,onWall:T,isLamp:h,mat:o,textured:l,add:c,tub:v,box:u,cyl:f,rod:d,cushion:p,prism:g,picture:y,blind:_,pixelClock:E,starBase:w,paintWalls:m,materials:x,respond:(A,D,C=[])=>{S??=[...x().map(P=>[P,P.color.clone(),!0]),...C.map(P=>[P,P.color.clone(),!1])];for(let[P,B,V]of S)P.color.copy(B).multiplyScalar(A),V&&P.emissive.copy(B).multiply(D)}}}var Fi=(i,t)=>{let e=new oe(0,0,0),n=new oe;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),pe).multiplyScalar(o*t));return e};function dm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:d,pixelClock:p,materials:v}=ni({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,y=o(15855596,{roughness:.45}),T=o(4396863,{roughness:.12,metalness:.15}),_=o(12896203,{roughness:.3,metalness:.4}),E=o(1513242,{roughness:.35}),[w,x,S,$]=ei.room;d(ei.walls);{let{y:rt,w:N,len:et,head:k}=ei.bed,j=rt-N/2,z=rt+N/2,it=S-k,ot=it-et;c([ot-4,j-4,it,j],12,36,y),c([ot-4,z,it,z+4],12,36,y),c([ot-4,j,ot,z],12,36,y),c([ot+6,j+6,it-6,z-6],.3,12,E),c([ot,j,it,z],20,50,o(8358540,{roughness:1}),5),c([it,j+9,S-1,z-9],12,96,T);for(let Q of[j-5,z-9])c([it-1,Q,S-.5,Q+14],.3,98,y);let pt=(Q,tt,mt,Tt)=>{Q.fillStyle="#7d62a8";for(let ft=0;ft<6;ft++)Q.save(),Q.translate(tt,mt),Q.rotate(ft*Math.PI/3),Q.beginPath(),Q.ellipse(Tt*.6,0,Tt*.55,Tt*.22,0,0,7),Q.fill(),Q.restore()},_t=Q=>Ve(1024,640,(tt,mt,Tt)=>{let ft=0;for(let[Y,qt,Vt]of Q){tt.fillStyle=qt,tt.fillRect(ft*mt,0,(Y-ft)*mt+1,Tt);let Xt=(Y-ft)*mt;if(Vt)for(let kt=0;kt<Vt;kt++){let ie=ft*mt+Xt*(.15+g()*.7),Kt=Tt*(kt+.2+g()*.6)/Vt;tt.strokeStyle=Vt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",tt.lineWidth=2,tt.beginPath(),tt.moveTo(ie,Kt),tt.quadraticCurveTo(ie+(g()-.5)*90,Kt+60,ft*mt+Xt*(.2+g()*.6),Math.min(Tt,Kt+130)),tt.stroke(),Vt>6?pt(tt,ie,Kt,20+g()*9):(tt.fillStyle="#d9c9ea",tt.beginPath(),tt.ellipse(ie,Kt,9,4,g()*3,0,7),tt.fill())}ft=Y}tt.globalAlpha=.025;for(let Y=0;Y<40;Y++)tt.fillStyle=g()<.5?"#000":"#fff",tt.beginPath(),tt.ellipse(g()*mt,g()*Tt,30+g()*130,6+g()*16,g()*3,0,7),tt.fill();tt.globalAlpha=1}),vt="#33285c",Rt="#a77fc0",O=l(_t([[.1,vt],[.32,Rt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,vt]])),L=it-38,U=ot-3;for(let[Q,tt]of[[j-7,rt-.5],[rt+.5,z+7]]){let mt=L-U,Tt=tt-Q,ft=new ds(mt,26,Tt,6,7),Y=ft.attributes.position;for(let qt=0;qt<Y.count;qt++){let Vt=Y.getX(qt)/mt,Xt=Y.getZ(qt)/Tt;ft.attributes.uv.setXY(qt,.5-Vt,.5-Xt)}a(ft,O,(U+L)/2,48,(Q+tt)/2)}let Z=l(Ve(128,128,Q=>{Q.fillStyle=Rt,Q.fillRect(0,0,128,128),Q.fillStyle=vt,Q.fillRect(0,78,128,50)}));for(let Q of[-1,1])f(46,74,16,Z,it-22,58,rt+Q*45,.35)}let b=(rt,N,et,k)=>{let j=o(4864562),z=o(11545186,{roughness:.7,side:Re});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),rt,N,et).castShadow=!1;let it=[rt,N+2,et];for(let ot=1;ot<=7;ot++){let pt=[rt+Math.sin(ot*.9)*3-ot*.7,N+2+k*ot/7,et+Math.cos(ot*1.3)*3];if(u(it,pt,.3,j),it=pt,ot>2)for(let _t=0;_t<5;_t++){let vt=_t*1.257+ot;a(new Ae(2,10,6).scale(1,.35,.7),z,pt[0]+Math.cos(vt)*2,pt[1],pt[2]+Math.sin(vt)*2).rotation.set(.4,-vt,.3)}}};for(let[rt,N]of ei.stands){let{w:et,d:k,h:j}=ei.stand,z=S-1-k,it=rt-et/2,ot=rt+et/2;c([z+1.6,it,S-1,ot],2,j-2,y),c([z-.5,it-.5,S-1,ot+.5],j-2,j,y),c([z,it+.4,z+1.6,ot-.4],j/2+.3,j-2.4,T),c([z,it+.4,z+1.6,ot-.4],2.4,j/2-.3,y);for(let Rt of[j*.73,j*.28])u([z-1.6,Rt,rt-8],[z-1.6,Rt,rt+8],.6,_);let pt=S-17,_t=rt-N*3;h(5,5.5,1.5,y,pt,j,_t),h(.7,.7,7,_,pt,j+1.5,_t),h(8,5.5,13,o(15327437,{roughness:.9}),pt,j+8,_t),b(S-9,j,rt+N*15,34);let vt=c([S-32,rt+N*8-6,S-30.6,rt+N*8+6],j,j+17,N>0?o(15129796):o(3811874));if(vt.rotation.z=-.15,N<0){let Rt=S-27,ht=rt+14;h(3.6,3.6,.6,E,Rt,j,ht),a(new ln(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),Rt,j+1,ht),a(new Ae(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),Rt,j+4.9,ht)}}let A;{let{y0:rt,y1:N,d:et,h:k}=ei.chest,j=w+1.5,z=j+et,it=N-rt,ot=it*.33;c([j,rt,z-1.8,N],2,k-2,y),c([j,rt-.6,z+.6,N+.6],k-2,k,y);for(let[G,O]of[[rt,rt+ot],[N-ot,N]]){c([z-1.8,G+.3,z,O-.3],2.4,k-2.4,y);let L=(G+O)/2;u([z+1.8,k-13,L-9],[z+1.8,k-13,L+9],.7,_)}let pt=(k-4.8)/4;for(let G=0;G<4;G++){c([z-1.8,rt+ot+.3,z,N-ot-.3],2.4+G*pt+.3,2.4+(G+1)*pt-.3,T);let O=2.4+(G+.72)*pt,L=(rt+N)/2;u([z+1.8,O,L-10],[z+1.8,O,L+10],.7,_)}let _t=(rt+N)/2,vt=j+14,{w:Rt,h:ht}=ei.tv;c([vt-2,_t-Rt/2,vt+1.6,_t+Rt/2],k+7,k+7+ht,E),c([vt+1.6,_t-Rt/2+1,vt+1.8,_t+Rt/2-1],k+8.5,k+6+ht,o(723984,{roughness:.12}));for(let G of[-1,1])u([vt,k+7,_t+G*12],[vt+15,k+.8,_t+G*30],.8,_),u([vt,k+7,_t+G*12],[vt-9,k+.8,_t+G*26],.8,_);c([z-25,_t-24,z-2,_t+24],k,k+.4,o(2828846,{roughness:1})),A=p(z-11,k+.4,_t)}{let rt=Ve(256,512,(N,et,k)=>{N.fillStyle="#6d4660",N.fillRect(0,0,et,k);for(let j=0;j<9e3;j++)N.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][j%3],N.fillRect(g()*et,g()*k,2,3)});c(ei.rug,.4,2.2,l(rt,{roughness:1}),.8)}{let{rod:[rt,N],z:et,panels:k}=ei.curtains,j=r(1,x),z=x+11,it=o(15328993,{roughness:1,side:Re});u([rt,et,z],[N,et,z],1.2,_,j);for(let ot of[rt,N])a(new Ae(2.2,16,12),_,ot,et,z,j);for(let[ot,pt]of k){let _t=Math.round((pt-ot)/11),vt=new Ge(pt-ot,et+2,_t*10,1),Rt=vt.attributes.position;for(let ht=0;ht<Rt.count;ht++)Rt.setZ(ht,Math.sin((Rt.getX(ht)/(pt-ot)+.5)*_t*Math.PI*2)*(Rt.getY(ht)>0?3.6:4.8));vt.computeVertexNormals(),a(vt,it,(ot+pt)/2,(et+4)/2+1,z,j)}}{let{x:rt,z:N,w:et,h:k}=ei.picture,j=l(Ve(128,176,z=>{z.fillStyle="#e6dcd0",z.fillRect(0,0,128,176),z.fillStyle="rgba(120,80,104,.8)";for(let[it,ot,pt]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])z.beginPath(),z.ellipse(it,ot,pt,pt*.55,.3,0,7),z.fill()}));c([rt-et/2,$-2,rt+et/2,$-.5],N-k/2,N+k/2,o(11041605,{roughness:.4})),a(new Ge(et-3,k-3).rotateY(Math.PI),j,rt,N,$-2.1).castShadow=!1;for(let[z,it]of ei.switches)c([z,$-1.6,it,$-.4],101,109,y)}let{x:D,y:C,canopy:P,pendants:B}=ei.chandelier,V=new le({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),F=[a(new Te(P,P,3,48),V,D,e-3,C),a(new ln(P,.7,8,64).rotateX(Math.PI/2),o(10984075),D,e-3,C)];for(let rt of F)rt.castShadow=!1,rt.raycast=()=>{};let H=(()=>{let rt=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],N=7,et=(j,z)=>{let it=(z+j%2/2)/N*Math.PI*2;return new lt(Math.cos(it)*rt[j][1],rt[j][0],Math.sin(it)*rt[j][1])},k=[];for(let j=0;j<rt.length;j++)for(let z=0;z<N;z++)k.push([et(j,z),et(j,z+1)]),j+1<rt.length&&k.push([et(j,z),et(j+1,z)],[et(j,z),et(j+1,j%2?z+1:z-1)]);return k})(),I={};for(let[rt,N]of[["sypialnia_2",ei.chandelier.power2],["sypialnia_1",ei.chandelier.power1]]){let et=new ve;et.userData.tap=["lamp",rt],i.add(et);let k=new le({color:14203274,roughness:.4,emissive:0}),j=new le({color:15921128,roughness:.4,emissive:0}),z=B[rt];for(let[ot,pt,_t]of z){let vt=D+ot,Rt=C+pt,ht=e-_t;u([vt,e-4,Rt],[vt,ht+11,Rt],.25,o(13617858),et).castShadow=!1;let G=new Qn(new Te(.38,.38,1,5),k,H.length),O=new En;H.forEach(([L,U],Z)=>{O.position.copy(L).add(U).multiplyScalar(.5),O.scale.set(1,L.distanceTo(U),1),O.quaternion.setFromUnitVectors(new lt(0,1,0),U.clone().sub(L).normalize()),O.updateMatrix(),G.setMatrixAt(Z,O.matrix)}),G.position.set(vt,ht,Rt),et.add(G),a(new Ae(12,12,8),Ri,vt,ht,Rt,et).castShadow=!1,a(new Ae(4.2,20,14),j,vt,ht,Rt,et).castShadow=!1}let it=ot=>z.reduce((pt,_t)=>pt+_t[ot],0)/z.length;I[rt]={bulb:Vn(i,D+it(0),e-it(2),C+it(1)),cage:k,glow:j,power:N,on:!1}}let W=Eh(()=>[...v(),s]);return{setTime:A,refreshShadows(){for(let rt of Object.values(I))rt.bulb.refresh()},setLamp(rt,N,et,k=1){let j=I[rt];j.on=N,j.bulb.set(N,et,j.power*(.3+.7*k)),j.glow.emissive.setRGB(...et.map(it=>it/255),pe),j.cage.emissive.copy(j.glow.emissive),j.glow.emissiveIntensity=N?1:0,j.cage.emissiveIntensity=N?.35:0;let z=Object.values(I).reduce((it,ot)=>it+(ot.on?ot.power:0),0);W(z?n.eye("sypialnia",z*ei.chandelier.adapt):1)}}}var pm=["sypialnia_2","sypialnia_1"];function ps(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new ze;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=mm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=mm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(p)}}}return a}function mm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?ci:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new pi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);l.setComponent(f+u,p,v)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Fb=new Float64Array(1),Xw=new Int32Array(Fb.buffer);function gm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:d,cushion:p,picture:v,blind:m,starBase:g,paintWalls:y,respond:T}=ni({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[_,E,w,x]=je.room,S=a(15724011,{roughness:.5}),$=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),A=a(12172223,{roughness:.3,metalness:.4}),D=a(13608563,{roughness:.6});y(je.walls);{let[ht,G,O,L]=je.sofa,U=c(Ve(64,128,(tt,mt,Tt)=>{for(let ft=0;ft<Tt;ft++){let Y=Math.abs(Math.sin(ft/Tt*Math.PI*4))**.6;tt.fillStyle=`rgb(${34+44*Y},${40+48*Y},${52+54*Y})`,tt.fillRect(0,ft,mt,1)}tt.globalAlpha=.1;for(let ft=0;ft<40;ft++)tt.fillStyle=o()<.5?"#000":"#cfd6e6",tt.fillRect(o()*mt,o()*Tt,12,5)}),{roughness:1});U.map.wrapS=U.map.wrapT=wn;let Z=tt=>{let{position:mt,uv:Tt}=tt.geometry.attributes;for(let ft=0;ft<mt.count;ft++)Tt.setXY(ft,mt.getZ(ft)/60,(mt.getX(ft)-mt.getY(ft))/13);return tt};Z(u([ht+2,G,O,L],2,42,U,4)),Z(u([ht+2,G+5,ht+17,L-5],40,74,U,5));let Q=(G+L)/2;for(let tt of[-1,1])Z(p(50,82,20,U,ht+27,63,Q+tt*42,-1.2)),Z(h(new dr(11,52,8,20).rotateZ(Math.PI/2),U,ht+52,52,Q+tt*((L-G)/2-12)))}{let{rect:[ht,G,O,L],h:U}=je.desk;u([ht,G,O,L],U-2.5,U,b,1);for(let Xt of[ht+20,O-20])u([Xt-3.5,G+2,Xt+3.5,L-2],.4,3.5,b),u([Xt-4,G+25,Xt+4,G+33],3,U-2,b);let Z=ht+23,Q=G+28,tt=17,mt=[];f(tt+3,tt+4,1.5,S,Z,U,Q),f(tt,tt-1,10,S,Z,U+1.5,Q);for(let Xt=0;Xt<14;Xt++){let kt=Xt/14*Math.PI*2,ie=(Kt,he)=>new lt(Math.cos(kt)*Kt,he,Math.sin(kt)*Kt);mt.push(new Gn(new li([ie(tt-1,11),ie(tt-1,28),ie(tt-1,44),ie(tt*.8,53),ie(tt*.4,58),ie(1,60)]),14,.22,4))}for(let Xt=14;Xt<46;Xt+=4)mt.push(new ln(tt-1,.18,4,32).rotateX(Math.PI/2).translate(0,Xt,0));h(ps(mt.map(Xt=>Xt.toNonIndexed())),S,Z,U,Q),f(4,5,3,S,Z,U+59,Q),d([Z-tt+1,U+24,Q],[Z+tt-1,U+24,Q],.7,D);let Tt=O-38,ft=G+22;f(7,7.5,1.5,S,Tt,U,ft),d([Tt,U+1,ft],[Tt,U+32,ft],1,S),u([Tt-20,ft-2.5,Tt+2,ft+2.5],U+31,U+33,S,.8);let Y=Xt=>a(Xt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Xt,kt)=>u([O-25,G+4,O-4,G+32],U+kt*9,U+kt*9+8.4,Y(Xt),1));let qt=93,Vt=E-1;u([691,Vt-5,701,Vt+5],qt,qt+14,a(16053490,{transparent:!0,opacity:.8})),h(new ws(8,7,4).rotateY(Math.PI/4),S,696,qt+17.5,Vt),f(.8,.8,8,D,724,qt,Vt);for(let Xt=0;Xt<4;Xt++)u([715+Xt*2,Vt-.8,733-Xt*2,Vt+.8],qt+7+Xt*6,qt+13+Xt*6,S);u([752,Vt-6,772,Vt+6],qt,qt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Xt,kt)=>u([754+kt*4,Vt-4,757+kt*4,Vt+4],qt+1,qt+24-kt*2,a(Xt)))}{let{x:ht,y:G}=je.chair;g(ht,G,S,S),u([ht-22,G-22,ht+22,G+20],42,49,a(14258069,{roughness:.9}),3);let O=u([ht-20,G+20,ht+20,G+24],56,96,S,1.9);O.rotation.x=.12,u([ht-3,G+14,ht+3,G+24],42,60,S);for(let L of[-1,1])d([ht+L*21,45,G],[ht+L*26,64,G],1,S),u([ht+L*26-2.5,G-12,ht+L*26+2.5,G+10],64,66.5,S,1);h(new Te(14,11,34,28,1,!0),a(2237223,{side:Re}),je.desk.rect[2]-42,17.5,je.desk.rect[1]+22)}let C=(ht,G,O)=>{d([ht,G,O],[ht-3,G,O],.8,$),h(new Ae(2,14,10).scale(.6,1,1),S,ht-3.4,G,O)},P=([ht,G,O,L],U)=>{u([ht-1.5,G-1,O,L+1],U-2.5,U,$);for(let Z of[G,L-4])for(let Q of[ht,O-5])u([Q,Z,Q+5,Z+4],.3,U-2.5,S)},B=a(9276298),V=(ht,G,O,L,U)=>{u([ht+.5,G,ht+1.5,O],L,U,B),u([ht,G+.4,ht+1.4,O-.4],L+.4,U-.4,S)};{let ht=je.wardrobe.rect,G=je.wardrobe.h,[O,L,U,Z]=ht,Q=(L+Z)/2;P(ht,G),u([O+1.5,L+1,U,Z-1],9,G-2.5,S),V(O+.3,L+4,Q,35,G-6),V(O+.3,Q,Z-4,35,G-6),V(O+.3,L+4,Z-4,12,32),u([O,L+4,O+1.5,Z-4],32,34,$);for(let tt of[-1,1])C(O,98,Q+tt*6),C(O,22,Q+tt*26)}{let ht=je.chest.rect,G=je.chest.h,[O,L,U,Z]=ht,Q=(L+Z)/2;P(ht,G),u([O+1.5,L+1,U,Z-1],9,G-2.5,S);for(let[Y,qt]of[[L+4,Q],[Q,Z-4]])for(let[Vt,Xt]of[[31,55],[55,G-4]])V(O+.3,Y,qt,Vt,Xt),C(O,(Vt+Xt)/2,(Y+qt)/2);V(O+.3,L+4,Z-4,11,28),u([O,L+4,O+1.5,Z-4],28,30,$);for(let Y of[-1,1])C(O,19,Q+Y*28);let tt=104,mt=new be;mt.moveTo(-tt/2,0),mt.lineTo(tt/2,0),mt.lineTo(tt/2,62),mt.bezierCurveTo(tt/2-14,74,34,62,24,72),mt.bezierCurveTo(12,84,-12,84,-24,72),mt.bezierCurveTo(-34,62,-tt/2+14,74,-tt/2,62),h(new Oe(mt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),S,U-3,G,Q).userData.keep=!0;let Tt=new Xi(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(Tt,a(11450818,{roughness:.08,metalness:.35}),U-5,G+40,Q);let ft=[15316899,15785082,12034012,9422746,15986664,14252175];for(let Y of[-1,1]){u([U-18,Q+Y*(tt/2)-.8,U-4,Q+Y*(tt/2)+.8],G,G+60,S);for(let qt of[16,34,50]){h(new Te(13,13,1.4,20,1,!1,Y>0?Math.PI:-Math.PI/2,Math.PI/2),S,U-5,G+qt,Q+Y*(tt/2-1));for(let Vt=0;Vt<2;Vt++){let Xt=7+o()*5;f(1.5,1.6,Xt,a(ft[Math.floor(o()*6)],{roughness:.4}),U-8-Vt*3,G+qt+.7,Q+Y*(tt/2-4-Vt*3))}}}for(let[Y,qt]of[[-34,15255245],[4,2763310],[30,15044533]])u([U-28,Q+Y-8,U-16,Q+Y+8],G,G+7,a(qt),1)}{let ht=je.shelf.rect,G=je.shelf.h,[O,L,U,Z]=ht;P(ht,G),u([U-1.5,L,U,Z],9,G-2,S);for(let tt of[L,Z-1.8])u([O,tt,U,tt+1.8],6,G-2,S);for(let tt of[30,62,84,106])u([O+1,L,U,Z],tt-2,tt,S);V(O+.3,L+4,Z-4,10,27);for(let tt of[-1,1])C(O,18,(L+Z)/2+tt*20);u([O+5,L+5,U-4,L+36],30,52,a(2068374),2),u([O+5,L+40,U-4,Z-5],30,52,a(9083445),2);for(let tt=0;tt<13;tt++){let mt=12+o()*7;u([U-22,L+6+tt*3.4,U-4,L+9+tt*3.4],62,62+mt,a([6000442,13589068,4157360,15058250,14253992][tt%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([tt,mt,Tt])=>u([U-28,L+Tt,U-6,L+Tt+15],tt,tt+12,a(mt),1.5));let Q=new ve;Q.position.set(O+20,G,(L+Z)/2),Q.rotation.y=-.3,l.add(Q),u([-1.5,-36,1.5,36],4,47,b,1,Q),u([-7,-12,7,12],0,1,b,0,Q),u([-1,-3,1,3],1,5,b,0,Q),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,Q)}{let{rect:[ht,G,O,L],h:U}=je.trolley;for(let Z of[ht,O-2])for(let Q of[G,L-2])u([Z,Q,Z+2,Q+2],.3,U,D);for(let Z of[10,38,66]){u([ht+1,G+1,O-1,L-1],Z,Z+1.5,S);for(let Q of[G+1,L-2.4])u([ht+1,Q,O-1,Q+1.4],Z,Z+10,S);for(let Q of[ht+1,O-2.4])u([Q,G+1,Q+1.4,L-1],Z,Z+10,S)}u([ht+6,G+5,O-6,L-6],11.5,26,a(14197705),1),u([ht+6,G+5,O-6,L-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([Z,Q,tt])=>h(new Ae(6,18,14),a(Z,{roughness:1}),ht+Q,74,G+tt))}{let ht=c(Ve(256,420,(ft,Y,qt)=>{ft.fillStyle="#a2a4a6",ft.fillRect(0,0,Y,qt);for(let Vt=0;Vt<700;Vt++)ft.fillStyle=Vt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",ft.beginPath(),ft.ellipse(o()*Y,o()*qt,6+o()*14,3+o()*6,o()*3,0,7),ft.fill()}),{roughness:1});u(je.rug,.4,3,ht,1.2);let{x:G,ys:O,a:L,h:U}=je.tables,Z=L/2,Q=c(Ve(256,256,ft=>{ft.fillStyle="#d9c3a4",ft.fillRect(0,0,256,256),ft.strokeStyle="rgba(140,110,78,.4)",ft.lineWidth=1.6;for(let Y=5;Y<128;Y+=6)ft.beginPath(),ft.arc(128,128,Y,0,7),ft.stroke()}));O.forEach((ft,Y)=>{u([G-Z,ft-Z,G+Z,ft+Z],U-1.8,U,b),u([G-Z,ft-Z,G+Z,ft+Z],3,4.8,b);for(let Vt of[-1,1])u([G-Z,ft+Vt*(Z-.9)-.9,G+Z,ft+Vt*(Z-.9)+.9],3,U,b);let qt=Y?ft+Z:ft-Z;for(let Vt=0;Vt<9;Vt++)u([G-Z+1+Vt*5,qt-.7,G-Z+4+Vt*5,qt+.7],3.5,U-2,D);f(20,20,.7,Q,G,U,ft)});let tt=O[0]-2,mt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),G,U+.7,tt).castShadow=!1;for(let ft=0;ft<7;ft++){let Y=ft?6:0,qt=ft*1.047,Vt=G+Math.cos(qt)*Y,Xt=tt+Math.sin(qt)*Y,kt=U+(ft?24:27);d([G,U+3,tt],[Vt,kt,Xt],.3,a(5143109)),h(new mr(4,1),a(mt[ft%3],{roughness:.9,flatShading:!0}),Vt,kt,Xt)}let Tt=c(Ve(64,64,ft=>{ft.fillStyle="#f0ead9",ft.fillRect(0,0,64,64);for(let Y=0;Y<26;Y++){ft.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][Y%3];let qt=Y*2.4,Vt=6+Y;ft.fillRect(29+Math.cos(qt)*Vt,29+Math.sin(qt)*Vt,6,6)}}));f(5.5,5.5,1.4,Tt,G,U+.7,O[1])}let F={};{let ht=c(Ve(512,128,(mt,Tt,ft)=>{mt.fillStyle="#efe6e6",mt.fillRect(0,0,Tt,ft);for(let Y=0;Y<15;Y++){let qt=18+Y*34,Vt=26+Y%3*36;if(mt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][Y%3],Y%3){mt.beginPath();for(let Xt=0;Xt<10;Xt++){let kt=Xt*Math.PI/5,ie=Xt%2?4:9;mt.lineTo(qt+Math.sin(kt)*ie,Vt-Math.cos(kt)*ie)}mt.fill()}else mt.beginPath(),mt.moveTo(qt,Vt-12),mt.quadraticCurveTo(qt+4,Vt+2,qt+15,Vt+10),mt.lineTo(qt-15,Vt+10),mt.quadraticCurveTo(qt-4,Vt+2,qt,Vt-12),mt.fill()}}));m(je.blind,E,1,ht,A);let{y:G,z:O,r:L}=je.clock,U=a(13214285,{roughness:.3,metalness:.5}),Z=c(Ve(256,256,mt=>{for(let Tt=0;Tt<16;Tt++)mt.fillStyle=Tt%2?"#e3bcc0":"#f4efee",mt.fillRect(Tt*16,0,16,256);mt.fillStyle="#a8843a",mt.font="600 26px system-ui, sans-serif",mt.textAlign="center",mt.textBaseline="middle";for(let Tt=1;Tt<=12;Tt++)mt.fillText(Tt,128+Math.sin(Tt*Math.PI/6)*100,128-Math.cos(Tt*Math.PI/6)*100)}));h(new Xi(L-.6,48).rotateY(Math.PI/2),Z,_+2.4,O,G).castShadow=!1,h(new Te(L,L,1.8,48).rotateZ(Math.PI/2),U,_+1.4,O,G),h(new ln(L,.9,10,56).rotateY(Math.PI/2),U,_+2.4,O,G);for(let[mt,Tt]of[["h",8],["m",12.5]])F[mt]=h(new Te(.35,.35,Tt,8).translate(0,Tt/2,0),U,_+3,O,G);let Q=je.poster,tt=c(Ve(192,264,(mt,Tt,ft)=>{mt.fillStyle="#efe3df",mt.fillRect(0,0,Tt,ft),mt.fillStyle="#8d8763",mt.fillRect(16,18,Tt-32,ft-36),mt.fillStyle="#241f1c";for(let Y=0;Y<150;Y++)mt.beginPath(),mt.ellipse(22+o()*(Tt-44),24+o()*(ft-48),4+o()*4,3+o()*3,o()*3,0,7),mt.fill();mt.fillStyle="#e6b6cf",mt.font="700 27px system-ui, sans-serif",mt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((Y,qt)=>mt.fillText(Y,Tt/2,68+qt*38))}));v("w",w,Q.y,Q.z,Q.w,Q.h,a(14857908,{roughness:.6}),tt,2.5);for(let[mt,Tt]of je.switches)u([mt,x-1.6,Tt,x-.4],101,109,S)}let H=new ve;H.userData.tap=["lamp","panele_pn"],i.add(H);let I=new le({color:15329510,roughness:.5,emissive:0});for(let[ht,G]of je.tiles.cells){let{x:O,z:L,a:U}=je.tiles;u([O+ht*U+.15,x-2.4,O+(ht+1)*U-.15,x-.5],L+G*U+.15,L+(G+1)*U-.15,I,.4,H).castShadow=!1}u([je.tiles.x+1,x-2.4,je.tiles.x+7,x-.5],je.tiles.z-4,je.tiles.z,S);let{x:W,y:rt,r:N,top:et,bottom:k}=je.lamp,j=new ve,z=a(15132650,{roughness:.5,side:Re,flatShading:!0}),it=a(11777209,{roughness:.5,side:Re,flatShading:!0});{i.add(j),j.userData.tap=["room","pokoj_pn"];let ht=14,G=4,O=(Z,Q)=>{let tt=(Z+Q%2/2)/ht*Math.PI*2;return[Math.cos(tt)*N,k+(et-k)*Q/G,Math.sin(tt)*N]},L=[],U=[];for(let Z=0;Z<G;Z++)for(let Q=0;Q<ht;Q++){let tt=Z%2;L.push(...O(Q,Z),...O(Q+tt,Z+1),...O(Q+1,Z)),U.push(...O(Q,Z+1),...O(Q+1,Z+1),...O(Q+1-tt,Z))}for(let[Z,Q]of[[L,z],[U,it]]){let tt=new ze;tt.setAttribute("position",new de(Z,3)),tt.computeVertexNormals(),h(tt,Q,W,0,rt,j)}f(4,4,7,S,W,e-7.5,rt,j).castShadow=!1,d([W,et-12,rt],[W,e-5,rt],.4,S,j).castShadow=!1}let ot=new le({color:16052974,roughness:.4,emissive:0}),pt=k+13;h(new Ae(4.5,20,14),ot,W,pt,rt,j).castShadow=!1;let _t={bulb:Vn(i,W,pt,rt),on:!1,rgb:[255,255,255],power:0},vt={bulb:Vn(i,je.tiles.x+28,je.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},Rt=(ht,G,O,L,U,Z)=>{Object.assign(ht,{on:L,rgb:U,power:O*(.3+.7*Z)}),ht.bulb.set(L,U,ht.power),G.emissive.setRGB(...U.map(tt=>tt/255),pe),G.emissiveIntensity=L?.4+.6*Z:0;let Q=[_t,vt].reduce((tt,mt)=>tt+(mt.on?mt.power:0),0);T(Q?n.eye("pokoj_pn",Q*je.lamp.adapt):1,Fi([_t,vt],.006),[s])};return{setTime(ht,G){F.m.rotation.x=-G*Math.PI/30,F.h.rotation.x=-(ht%12+G/60)*Math.PI/6},refreshShadows(){_t.bulb.refresh(),vt.bulb.refresh()},setCeiling(ht,G,O=1){Rt(_t,ot,je.lamp.power,ht,G,O)},setTiles(ht,G,O=1){Rt(vt,I,je.tiles.power,ht,G,O)}}}function xm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:d,prism:p,picture:v,blind:m,pixelClock:g,starBase:y,paintWalls:T,respond:_}=ni({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[E,w,x,S]=nn.room,$=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),A=a(3618362,{roughness:.6}),D=a(1579292,{roughness:.5}),C=a(11117723,{roughness:.35,metalness:.4}),P=a(13181995,{roughness:.8}),B=a(2377375,{roughness:.8});T(nn.walls);let V={},F=new ai(new Uint8Array([214,212,207,255]),1,1);F.colorSpace=pe,F.needsUpdate=!0;let H=(O,L)=>(V[O]={material:c(F,L)}).material,I=E+.8,W=I+nn.depth;for(let[O,[L,U]]of nn.shelves.entries()){let Z=nn.corner.h,Q=(L+U)/2;u([I,L,I+1.5,U],2,Z-2,A);for(let mt of[L,U-1.8])u([I,mt,W-1.5,mt+1.8],.3,Z-2,b);u([I,L-.4,W+.8,U+.4],Z-2.5,Z,b);let tt=[42,78,122,155];for(let mt of tt)u([I,L+1,W-2,U-1],mt-2,mt,b);u([W-2,L+.4,W,U-.4],2,40,$),u([W,Q-15,W+2.4,Q+15],30,36,A),tt.forEach((mt,Tt)=>{let ft=L+5;for(;ft<U-8;){let Y=O?2+o()*2:5+o()*7,qt=O?16+o()*8:5+o()*13;u([I+6,ft,I+(O?20:17+o()*9),ft+Y],mt,mt+qt,a((O?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),ft+=Y+(O?.3:2+o()*6),O&&o()<.07*(Tt+1)&&(ft+=9)}})}let rt,N=(O,L,U,Z,Q,tt,mt)=>{let Tt=(L+U)/2,ft=(Q-Z)/tt;for(let[Y,qt]of[[L,Tt],[Tt,U]])for(let Vt=0;Vt<tt;Vt++)u([Y+.3,mt,qt-.3,mt+1.8],Z+Vt*ft+.35,Z+(Vt+1)*ft-.35,$,0,O)},et=(O,L,U)=>{let Z=new ve;return Z.position.set(O,0,L),Z.rotation.y=U,l.add(Z),Z};{let{y0:O,y1:L,h:U}=nn.chest,Z=(O+L)/2,Q=(L-O)/2;u([I,O,W-2,L],.3,U-2.5,A),u([I,O,W+.8,L],U-2.5,U,b);let tt=et(W-2,Z,Math.PI/2);N(tt,-Q,Q,2,U-3,3,0);for(let ft of[-1,1])u([ft*4-3.4,1.8,ft*4+3.4,4],61,93,A,0,tt);let mt=I+14,Tt=nn.tv;u([mt-2,Z-Tt.w/2,mt+1.6,Z+Tt.w/2],U+5,U+5+Tt.h,D,1),u([mt-9,Z-22,mt+11,Z+22],U,U+1.2,D),u([mt-1.5,Z-5,mt+1,Z+5],U+1,U+6,D),u([mt+1.6,Z-Tt.w/2+3,mt+1.8,Z+Tt.w/2-3],U+9,U+2+Tt.h,a(723984,{roughness:.1})),rt=g(W-9,U,Z+2)}{let{x:O,y:L,d:U,h:Z}=nn.corner,Q=E+.8,tt=w+.8,mt=Q+U,Tt=[[Q,tt],[O,tt],[O,tt+U],[mt,L],[Q,L]];p(Tt,.3,Z-2.5,A),p(Tt.map(([Kt,he])=>[Kt+(Kt>Q?.8:0),he]),Z-2.5,Z,b);let ft=mt,Y=L,qt=O,Vt=tt+U,Xt=Math.hypot(qt-ft,Vt-Y),kt=et((ft+qt)/2,(Y+Vt)/2,Math.atan2(Y-Vt,qt-ft));N(kt,-Xt/2+.6,Xt/2-.6,2,Z-3,5,0);for(let Kt of[-1,1])u([Kt*4-3.4,1.8,Kt*4+3.4,4],62,93,A,0,kt);let ie=(Kt,he,R,M,at,K)=>{let X=new Ge(he,at-M,24,1),ct=X.attributes.position;for(let st=0;st<ct.count;st++)ct.setZ(st,K(ct.getX(st)+R));X.computeVertexNormals();let gt=h(X,H(Kt,{alphaTest:.5,roughness:.9}),R,(M+at)/2,0,kt);gt.castShadow=!1,gt.visible=!1,V[Kt].mesh=gt};ie("szalik",26,-Xt/2+21.5,104,194,()=>2.4),ie("koszulka",68,20,90,194,Kt=>2.6+3*Math.max(0,Math.cos((Kt-18)/30*Math.PI/2)))}{let{rect:[O,L,U,Z],h:Q}=nn.desk;u([O,L,U,Z],Q-2.5,Q,D,1);for(let ie of[O+14,U-14])u([ie-3.5,L+2,ie+3.5,Z-2],.4,3.5,D),u([ie-4,L+22,ie+4,L+30],3,Q-2,D);let tt=O+76;u([tt-31,L+14,tt+31,L+17],Q+5,Q+38,D,.8),u([tt-30,L+17,tt+30,L+17.3],Q+6.5,Q+37,a(789777,{roughness:.12})),u([tt-12,L+6,tt+12,L+24],Q,Q+1,A),u([tt-2.5,L+12,tt+2.5,L+15],Q+1,Q+12,A);let mt=a(4869460,{roughness:.4,metalness:.25}),Tt=O+25,ft=L+15,Y=Q+2.4,qt=(ie,Kt=.75)=>new rn({color:new oe().setHSL(ie*.83,.9,.5).multiplyScalar(Kt)});u([Tt-15,ft+1,Tt+15,ft+23],Q,Y,D,.8),u([Tt-17.7,ft,Tt+17.7,ft+25.9],Y,Y+2.2,mt,.7);for(let ie=0;ie<15;ie++){let Kt=Tt-16+ie*2.15,he=qt(ie/14);u([Kt,ft+6.2,Kt+2.1,ft+16.6],Y+2.2,Y+2.35,he).castShadow=!1;for(let R=0;R<5;R++)u([Kt+.25,ft+6.4+R*2.05,Kt+1.85,ft+8+R*2.05],Y+2.35,Y+2.7,D);u([Tt-17+ie*2.27,ft+25.7,Tt-14.8+ie*2.27,ft+26.2],Y+.3,Y+1,qt(ie/14,1)).castShadow=!1}u([Tt-6,ft+17.8,Tt+5,ft+24.4],Y+2.2,Y+2.35,a(3685185,{roughness:.3}));let Vt=new ve;Vt.position.set(Tt,Y+2,ft+2.4),Vt.rotation.x=-.32,l.add(Vt);for(let[ie,Kt,he,R,M]of[[35.4,23,.8,0,mt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new Ne(ie,Kt,he),M,0,12,R,Vt);u([tt-25,L+30,tt+18,L+44],Q,Q+2.4,a(2368810),.8);for(let ie=0;ie<4;ie++)for(let Kt=0;Kt<14;Kt++)u([tt-24+Kt*2.95,L+31+ie*3.1,tt-21.6+Kt*2.95,L+33.5+ie*3.1],Q+2.4,Q+3,A);u([U-28,L+27,U-1,L+57],Q,Q+.4,P,0),u([U-27.2,L+27.8,U-1.8,L+56.2],Q+.1,Q+.6,a(2302246,{roughness:1})),h(new Ae(1,16,10).scale(3,1.8,5),A,U-14,Q+1.6,L+41);let Xt=O+6,kt=L+8;d([Xt,Q,kt],[Xt,Q+52,kt],1,D),d([Xt,Q+52,kt],[Xt+6,Q+78,kt+12],1,D),d([Xt+6,Q+78,kt+12],[Xt+20,Q+74,kt+34],1.4,D)}{let{x:O,y:L}=nn.chair,U=a(1908001,{roughness:.4});y(O,L,D,A,32),u([O-26,L-26,O+26,L+22],42,52,U,4);for(let Q of[-1,1])u([O+Q*31-3.5,L-14,O+Q*31+3.5,L+12],64,67,D,1.2),d([O+Q*26,47,L],[O+Q*31,64,L],1.6,D);let Z=Q=>new be([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([tt,mt])=>new Ft(tt*Q,42+(mt-42)*Q)));for(let[Q,tt,mt,Tt]of[[1,5,$,1.5],[.955,8,U,0]]){let ft=h(new Oe(Z(Q),{depth:tt,bevelEnabled:!1}),mt,O,48,L+19+Tt);ft.rotation.x=.16}}{let{xs:O,z:L,w:U,h:Z}=nn.posters;O.forEach((Q,tt)=>v("s",w,Q,L,U,Z,$,H(`plakat_${tt+1}`,{roughness:.6}),.2));for(let[Q,tt]of nn.switches)u([Q,w+.4,tt,w+1.6],110,118,$)}{let[O,L,U,Z]=nn.sofa,Q=a(10397101,{roughness:1}),tt=7;for(let[Tt,ft]of[[L,L+tt],[Z-tt,Z]])u([O,Tt,U-8,ft],1,60,Q,3);u([O+5,L+tt,U-4,Z-tt],3,43,Q,3);let mt=(Z-L-2*tt)/3;for(let Tt=0;Tt<3;Tt++)for(let[ft,Y,qt]of[[43,60,0],[59,77,3]])u([U-24+qt,L+tt+Tt*mt,U-5,L+tt+(Tt+1)*mt],ft,Y,Q,4);u([U-7,L+6,U-1,Z-3],3,78,Q,2),u([O+3.5,L+tt+2,U-22,Z-tt-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:O,z:L,w:U,h:Z}=nn.graffiti;v("w",x,O,L,U,Z,$,H("obraz",{roughness:.35}),.2)}{let O=c(Ve(256,256,ft=>{ft.fillStyle="#1c1c1f",ft.fillRect(0,0,256,256);for(let Y=0;Y<3e3;Y++)ft.fillStyle=Y%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",ft.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(nn.rug.r,nn.rug.r,2.6,O,nn.rug.x,.4,nn.rug.y);let{x:L,y:U,a:Z,h:Q}=nn.table,tt=Z/2,mt=1.1;u([L-tt,U-tt,L+tt,U+tt],Q-2.5,Q,a(2303533,{roughness:.35}));for(let ft of[-1,1]){for(let Y of[-1,1])u([L+ft*(tt-mt)-mt,U+Y*(tt-mt)-mt,L+ft*(tt-mt)+mt,U+Y*(tt-mt)+mt],3,Q-2,D);u([L-tt,U+ft*(tt-mt)-mt,L+tt,U+ft*(tt-mt)+mt],3,5,D),u([L+ft*(tt-mt)-mt,U-tt,L+ft*(tt-mt)+mt,U+tt],3,5,D)}let Tt=c(Ve(512,512,ft=>{ft.clearRect(0,0,512,512),ft.lineWidth=4;for(let Y=0;Y<150;Y++){let qt=o()*6.283,Vt=qt+.5+o()*1.3,Xt=60+o()*185,kt=40+o()*205;ft.strokeStyle=Y%3?"#cbb8a6":"#efe8df",ft.beginPath(),ft.moveTo(256+Math.cos(qt)*Xt,256+Math.sin(qt)*Xt),ft.quadraticCurveTo(256+Math.cos((qt+Vt)/2)*235,256+Math.sin((qt+Vt)/2)*235,256+Math.cos(Vt)*kt,256+Math.sin(Vt)*kt),ft.stroke()}for(let Y of[40,120,190,246])ft.beginPath(),ft.arc(256,256,Y,0,7),ft.stroke()}),{alphaTest:.4,side:Re});h(new Xi(21,48).rotateX(-Math.PI/2),Tt,L,Q+.5,U).castShadow=!1,h(new Te(11.5,9.5,32,28,1,!0),a(2237223,{side:Re}),nn.basket.x,16.4,nn.basket.y),m(nn.blind,S,-1,a(4880299,{roughness:1}),C)}let k=new ve;k.userData.tap=["lamp","pasek_pd"],i.add(k);let j=new le({color:15132392,roughness:.6,emissive:0});{let{x:O,y:L}=nn.strip,U=e-.4,Z=h(new Ne(1.6,U,2.6),j,O,U/2+.2,L,k);Z.rotation.y=Math.PI/4,Z.castShadow=!1,h(new Ne(20,U,20),Ri,O-7,U/2+.2,L-7,k).castShadow=!1}let z=nn.lamp,it=new ve;it.userData.tap=["room","pokoj_pd"],i.add(it);let ot=new le({color:16052714,roughness:.4,emissive:0});{let O=a(10719352,{roughness:.4,metalness:.35}),L=[];L.push(f(8,8,3.5,O,z.x,e-4,z.y,it),d([z.x,z.z+34,z.y],[z.x,e-3,z.y],.5,C,it)),L.push(f(7.5,9,13,O,z.x,z.z+20,z.y,it));for(let Z=0;Z<4;Z++)L.push(h(new ln(8.6,.8,8,32).rotateX(Math.PI/2),O,z.x,z.z+22+Z*3,z.y,it));let U=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(Z=>new Ft(...Z));L.push(h(new As(new Ts(U).getPoints(36),40),new le({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:Re,depthWrite:!1}),z.x,z.z,z.y,it));for(let Z=0;Z<26;Z++){let Q=()=>{let Tt=o()*6.283,ft=o()*2-1,Y=11*Math.sqrt(1-ft*ft);return[z.x+Math.cos(Tt)*Y,z.z+ft*11,z.y+Math.sin(Tt)*Y]},tt=Q(),mt=Q();L.push(d(tt,tt.map((Tt,ft)=>Tt+(mt[ft]-Tt)*.45),.13,C,it))}L.push(h(new Ae(5,20,16),ot,z.x,z.z,z.y,it));for(let Z of L)Z.castShadow=!1}let pt={bulb:Vn(i,z.x,z.z,z.y),on:!1,rgb:[255,255,255],power:0},_t={bulb:Vn(i,nn.strip.x-13,e/2,nn.strip.y-13),on:!1,rgb:[255,255,255],power:0},vt=(O,L,U,Z,Q,tt)=>{Object.assign(O,{on:Z,rgb:Q,power:U*(.3+.7*tt)}),O.bulb.set(Z,Q,O.power),L.emissive.setRGB(...Q.map(mt=>mt/255),pe),L.emissiveIntensity=Z?.4+.6*tt:0,Rt()},Rt=()=>{let O=[pt,_t].reduce((L,U)=>L+(U.on?U.power:0),0);_(O?n.eye("pokoj_pd",O*z.adapt):1,Fi([pt,_t],.004),[s])},ht=null,G=O=>{ht?.image.height!==O?.length&&(ht?.dispose(),ht=O&&new ai(new Uint8Array(O.length*4),1,O.length),ht&&(ht.colorSpace=pe,ht.magFilter=ht.minFilter=yn),!j.emissiveMap!=!ht&&(j.needsUpdate=!0),j.emissiveMap=ht),j.color.set(O?2763308:15132392),O&&(O.forEach((L,U)=>ht.image.data.set([...L,255],U*4)),ht.needsUpdate=!0)};return{setTime:rt,setPicture(O,L){let{material:U,mesh:Z}=V[O];U.map=U.emissiveMap=L,Z&&(Z.visible=!0)},refreshShadows(){pt.bulb.refresh(),_t.bulb.refresh()},setCeiling(O,L,U=1){vt(pt,ot,z.power,O,L,U)},adapt:Rt,setStrip(O,L,U=1){G(null),vt(_t,j,nn.strip.power,O,L,U)},setLeds(O){_t.on||vt(_t,j,nn.strip.power,!0,[255,255,255],1),G(O),j.emissive.set(16777215),j.emissiveIntensity=1;let L=[0,1,2].map(Z=>O.reduce((Q,tt)=>Q+tt[Z],0)/O.length),U=Math.max(...L);_t.rgb=U?L.map(Z=>Z*255/U):[0,0,0],_t.power=nn.strip.power*Math.min(1,U/128),_t.bulb.tint(_t.rgb,_t.power),Rt()}}}function _m({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:d,paintWalls:p,respond:v,isLamp:m}=ni({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,y,T,_]=Fn.room,E=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),S=l(13672524,{roughness:.3,metalness:.25}),$=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),A=({base:N,joint:et,vein:k,waves:j})=>{let z=a(Ve(1080,1620,(it,ot,pt)=>{let _t=ot/2,vt=pt/9;for(let Rt=0;Rt<2;Rt++)for(let ht=0;ht<9;ht++){let G=Rt*_t,O=ht*vt;it.save(),it.beginPath(),it.rect(G,O,_t,vt),it.clip(),it.fillStyle=N,it.fillRect(G,O,_t,vt);for(let L=0;L<10;L++){it.save(),it.translate(G+o()*_t,O+o()*vt),it.scale(_t*(.1+o()*.2),vt*(.2+o()*.4));let U=it.createRadialGradient(0,0,0,0,0,1),Z=o()<.5?"60,50,46":"255,250,244";U.addColorStop(0,`rgba(${Z},.05)`),U.addColorStop(1,`rgba(${Z},0)`),it.fillStyle=U,it.fillRect(-1,-1,2,2),it.restore()}for(let L=0;L<k.n;L++){let U=G+o()*_t,Z=O+o()*vt;it.strokeStyle=L%5?k.color:k.warm,it.lineWidth=.8+o()*1.6,it.beginPath(),it.moveTo(U,Z);for(let Q=0;Q<7;Q++)U+=8+o()*22,Z+=o()*44-20,it.lineTo(U,Z);it.stroke()}if(j)for(let L=0;L<8;L++){let U=G+o()*_t,Z=O+vt*(.3+o()*.6);it.strokeStyle="rgba(120,112,106,.2)",it.lineWidth=4,it.beginPath(),it.moveTo(U-34,Z+34),it.lineTo(U,Z),it.lineTo(U+34,Z+34),it.stroke()}it.restore()}it.fillStyle=et;for(let Rt=0;Rt<=9;Rt++)it.fillRect(0,Rt*vt-1.5,ot,3);for(let Rt=0;Rt<=2;Rt++)it.fillRect(Rt*_t-1.5,0,3,pt)}),{roughness:.35,side:Re});return z.map.wrapS=z.map.wrapT=wn,z.userData={w:180,h:270},z},D={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},C=A(D),P=A({...D,waves:!0}),B=A({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});p(Fn.walls.map(N=>({...N,tile:N.dark?B:N.n==="w"?P:C})));let V=l(9069895,{roughness:.25}),F=Fn.band;for(let{n:N,at:et,span:[k,j],open:z}of Fn.walls)for(let[it,ot]of z&&!z[3]?[[k,z[0]-6],[z[1]+6,j]]:[[k,j]]){let pt=N==="s"||N==="e"?[et+.3,et+.9]:[et-.9,et-.3];u(N==="s"||N==="n"?[it,pt[0],ot,pt[1]]:[pt[0],it,pt[1],ot],F,F+2,V).castShadow=!1}let H=(N,et,k)=>{let j=u(N,et,k,C),{position:z,uv:it,normal:ot}=j.geometry.attributes;for(let pt=0;pt<z.count;pt++)it.setXY(pt,((Math.abs(ot.getX(pt))>.5?z.getZ(pt):z.getX(pt))+30)/180,(Math.abs(ot.getY(pt))>.5?z.getZ(pt)+14:z.getY(pt)+(k-et)/2)/270);return j};{let{rect:[N,et,k,j],h:z}=Fn.bath,it=[N,et,k,j];H([N,j-3,T-.5,j-.8],.3,z-3.4),H([k,et,T-.5,j-3],.3,z-2),h(it,6,z,17,6,9,E),f(3,3,.8,x,k-34,17,(et+j)/2);let ot=c(new Te(3.4,3.4,1,24).rotateZ(Math.PI/2),x,N+6.4,z-11,(et+j)/2);ot.castShadow=!1;let{x:pt,shower:_t,z:vt}=Fn.mixer;u([pt-14,y+3,pt+14,y+8],vt-2.5,vt+2.5,S,.8);for(let ht of[-1,1])u([pt+ht*9-3,y+.5,pt+ht*9+3,y+4],vt-3,vt+3,S);u([pt-2,y+7,pt+2,y+19],vt-4.6,vt-2.6,S),u([_t-2,y+.5,_t+2,y+5],vt+4,vt+9,S),d([_t,vt-2,y+6],[_t,vt+20,y+9],1.1,S),u([_t-3,y+7,_t+3,y+11],vt+18,vt+27,S,1);let Rt=[[_t,vt-2,y+6],[_t-3,vt-26,y+14],[_t+2,z-34,y+26],[_t+15,z-33,y+28],[pt-4,vt-28,y+13],[pt-3,vt-3,y+6]];c(new Gn(new li(Rt.map(ht=>new lt(...ht))),48,.7,8),S)}{let{rect:[N,et,k,j],bottom:z,top:it}=Fn.vanity,ot=(et+j)/2,pt=a(Ve(256,256,G=>{G.fillStyle="#8f8a84",G.fillRect(0,0,256,256);for(let O=0;O<400;O++)G.fillStyle=O%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",G.beginPath(),G.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),G.fill()}),{roughness:.7});u([N+2,et,k,j],z,it-3,pt),u([N-.5,et-.5,k,j+.5],it-3,it,pt);let _t=(z+it-3)/2;for(let[G,O]of[[z,_t-.4],[_t+.4,it-3.4]]){u([N,et+.3,N+2,j-.3],G,O,w);let L=O-7;d([N-3,L,ot-13],[N-3,L,ot+13],.7,x);for(let U of[-12,12])u([N-3,ot+U-1,N,ot+U+1],L-.7,L+.7,x)}h([N+4,ot-25,N+38,ot+25],it,it+14,it+3,1.6,9,E),f(3,3,1,x,N+22,it+3,ot),u([k-7,ot-2.2,k-2.6,ot+2.2],it,it+29,S,.4),u([k-20,ot-2,k-3,ot+2],it+21,it+23.4,S,.4),u([k-9,ot-2,k-3,ot+2],it+29.6,it+31,S,.4);let vt=j-9,Rt=k-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),Rt,it,vt),f(1.4,2.2,3,S,Rt,it+12,vt),d([Rt,it+14,vt],[Rt,it+19,vt],.6,S),d([Rt,it+19,vt],[Rt-6,it+19,vt],.6,S);let ht=Fn.mirror;u([T-3,ht.y-ht.w/2,T-.5,ht.y+ht.w/2],ht.z-ht.h/2,ht.z+ht.h/2,x),u([T-3.3,ht.y-ht.w/2+.4,T-3,ht.y+ht.w/2-.4],ht.z-ht.h/2+.4,ht.z+ht.h/2-.4,l(11977416,{roughness:.08}));for(let[G,O]of Fn.switches)u([T-1.6,G,T-.4,O],101,109,w)}{let{rect:[N,et,k,j],h:z}=Fn.cistern,{y:it,len:ot,width:pt,top:_t}=Fn.toilet;H([N,et,k,j],.3,z);for(let L of[et,j])u([k-.5,L-.5,k+.4,L+.5],.3,z,V);u([k-.5,et,k+.4,j],z-.6,z+.3,V),u([k,it-12,k+1,it+12],85,101,w,.4),u([k+1,it-8,k+1.4,it+4],91,95,E),u([k+1,it+4.6,k+1.4,it+8.6],91,95,E);let vt=ot*.42,Rt=L=>{let U=new be;return U.moveTo(0,-pt*.46*L),U.lineTo(vt*L,-pt/2*L),U.absellipse(vt*L,0,(ot-vt)*L,pt/2*L,-Math.PI/2,Math.PI/2),U.lineTo(0,pt*.46*L),U.closePath(),U},ht=(L,U,Z,Q)=>c(new Oe(Rt(L),{depth:Z-U,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),Q,k+.6,Z,it);for(let L=0;L<10;L++){let U=L/9;ht(.55+.43*Math.sin(U*Math.PI/2),9+U*27,12.2+U*27,E)}ht(1,_t-3.4,_t-1.8,w),ht(1.01,_t-1.4,_t+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),N+11,z+.3,it+4),f(5.8,5.8,1.2,S,N+11,z+7.3,it+4);let{x:G,y:O}=Fn.paper;d([G,1,O],[G,66,O],.5,S),c(new ln(8,.5,8,28).rotateX(Math.PI/2),S,G,1.4,O),c(new ln(6.6,.4,8,28).rotateX(Math.PI/2),S,G,32,O),f(5.4,5.4,10,w,G,2,O),c(new Te(5.4,5.4,10,28).rotateX(Math.PI/2),w,G+4,56,O)}{let{rect:[N,et,k,j],h:z}=Fn.rack;for(let O of[N,k-2.4])for(let L of[et,j-2.4])u([O,L,O+2.4,L+2.4],.3,z,b);for(let O of[14,46,z-2]){for(let L of[et+.4,j-2])u([N,L,k,L+1.6],O-2.6,O,b);for(let L=0;L<6;L++)u([N+1+L*5.2,et,N+4.4+L*5.2,j],O,O+1.4,b)}u([N+4,et+5,k-4,j-5],15.4,34,w,1);let it=(N+k)/2,ot=(et+j)/2,pt=[];f(6.5,5,11,$,it,z-.6,ot);for(let O=0;O<70;O++){let L=o()*6.283,U=5+o()*17,Z=30+o()*26,Q=(tt,mt)=>new lt(Math.max(g+2-it,Math.cos(L)*U*tt),mt*Z,Math.sin(L)*U*tt);pt.push(new Gn(new li([Q(.12,0),Q(.3,.55),Q(1,1-U/90)]),6,.32,4))}c(ps(pt),l(5929541,{roughness:.9}),it,z+9,ot);let[_t,vt,Rt,ht]=Fn.rug,G=l(1918807,{roughness:1});u(Fn.rug,.4,1.8,G,.5);for(let O=vt+2.6;O<ht-1;O+=4.2)u([_t+1,O-1.7,Rt-1,O+1.7],1,3,G,.95)}{let{rect:[N,et,k,j],h:z,glass:it,column:ot}=Fn.shower;h([N,et,k,j],.3,z,2.4,4,3,E),f(5,5,.6,x,N+45,2.4,et+45);let pt=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ht of[[k-2.4,et+2,k-1.8,j-2],[N+2,et+1.8,k-2,et+2.4]])u(ht,z+1,it,pt).castShadow=!1;for(let[ht,G]of[[k-2,j-2],[N+1.4,et+2],[k-2,et+2]])u([ht-1.3,G-1.3,ht+1.3,G+1.3],z,it,x);let _t=(N+k)/2,vt=(et+j)/2;u([_t-.5,et+1.5,_t+.5,et+2.7],z+1,it,x),u([k-2.7,vt-.5,k-1.5,vt+.5],z+1,it,x);for(let ht of[0,1])u(ht?[k-3,et+1,k-1,j]:[N,et+1,k-1,et+3],z,z+1.6,x);c(new Ae(1.8,16,12),x,k-.6,105,et+14),c(new Ae(1.8,16,12),x,k-14,105,et+.4);let Rt=_-6;d([ot,100,Rt],[ot,212,Rt],1.1,x),u([ot-14,Rt-2.2,ot+14,Rt+2.2],98,102.4,x,1.6);for(let ht of[-8,8])d([ot+ht,100,Rt],[ot+ht,100,_-.5],1.6,x);c(new Gn(new li([[ot,211,Rt],[ot,219,Rt-5],[ot,220,Rt-22],[ot,217,Rt-33],[ot,207,Rt-36]].map(ht=>new lt(...ht))),24,1.1,10),x),f(12,12.5,1.4,x,ot,205,Rt-36),d([ot,190,Rt],[ot,190,_-.5],1,x),d([ot-2,124,Rt-3],[ot+3,130,Rt-12],1.2,x),c(new Te(5,4.4,2,24).rotateX(1),x,ot+3,129,Rt-14)}{let et=g-4,k=l(5583420,{roughness:.7}),j=l(5008198,{roughness:.8});f(5.5,4.6,10,$,et,163,366);for(let z=0;z<6;z++){let it=z*1.05,ot=7+z%3*3;c(new Ae(1,14,10).scale(6.5,.7,3.6),z%2?k:j,et+Math.cos(it)*4,177+ot,366+Math.sin(it)*ot).rotation.set(0,-it,.6),d([et,172,366],[et+Math.cos(it)*3,176+ot,366+Math.sin(it)*(ot-2)],.35,j)}f(5.2,5.2,11,w,et,163,342);for(let z=0;z<9;z++)c(new mr(2.4,1),z%3?E:j,et+Math.cos(z*2.4)*3.6,163+12.5+z%2*1.5,342+Math.sin(z*2.4)*3.6);for(let z of[323,402]){f(3.8,3.4,6,w,et,163,z);for(let it=0;it<9;it++)d([et,168,z],[et+Math.cos(it*.7)*2.6,176+it%3*2,z+Math.sin(it*.7)*2.6],.5,it%3?l(9404334):j)}}let I=new le({color:16118508,roughness:.4,emissive:0});for(let[N,et]of Fn.pendants){let k=[],j=[[4,0],[11,-17],[7.5,-25]];for(let ot=0;ot<12;ot++){let pt=ot/12*6.283,_t=([vt,Rt])=>new lt(Math.cos(pt)*vt,Rt,Math.sin(pt)*vt);for(let vt=0;vt<2;vt++)k.push(new Gn(new Es(_t(j[vt]),_t(j[vt+1])),1,.35,5))}for(let[ot,pt]of[j[0],j[2]])k.push(new ln(ot,.45,6,32).rotateX(Math.PI/2).translate(0,pt,0));let z=216,it=[c(ps(k),S,N,z,et),f(3,3,9,S,N,z-8,et),d([N,z,et],[N,e-4,et],.5,$),f(6,6,3,$,N,e-4.5,et),c(new Ae(4,20,16),I,N,z-14,et)];m(...it)}let W=Fn.lamp,rt=Vn(i,W.x,W.z,W.y);return{refreshShadows:rt.refresh,setCeiling(N,et,k=1){let j=W.power*(.3+.7*k);rt.set(N,et,j),I.emissive.setRGB(...et.map(z=>z/255),pe),I.emissiveIntensity=N?.4+.6*k:0,v(N?n.eye("lazienka",j*W.adapt):1,Fi([{on:N,rgb:et,power:j}],.005),[s])}}}function ym({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:d,respond:p,isLamp:v}=ni({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,y]=Yn.room,T=l(3421755,{roughness:.6}),_=l(14931656,{roughness:.85}),E=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});d(Yn.walls);{let{rect:[b,A,D,C],h:P,split:B}=Yn.cabinet,{y1:V,h:F,panel:H,rail:[I,W]}=Yn.bench;h([b,A,D-2,C-3],.3,P-2,T);for(let N of[.3,B,P-2.2])h([b,A-.4,D+.4,C-2.4],N,N+2.2,E);h([D-2,A+.4,D,C-3],B+2.6,P-2.6,T),h([D-2,A+.4,D,C-3],2.8,B-.4,T),h([D,A+9,D+.4,C-11],16,B-19,l(11124939,{roughness:.08}));for(let[N,et]of[[F,80],[80,114],[114,146],[146,B],[B,P]])h([b+.5,C-3.4,D-.8,C],N+.2,et-.2,_,1.5);let rt=(C+V)/2;h([b,C,D-2,V],.3,F-6,T),h([b,C,D,V+.4],F-6,F-4.4,E),h([b,C,D,V+.4],.3,1.8,E);for(let[N,et]of[[C,rt],[rt,V]]){h([D-2,N+.3,D,et-.3],2.2,F-6.4,T),h([b,N+.15,D+.4,et-.15],F-4.4,F,_,1.6);for(let[k,j]of[[F,86],[86,124],[124,I],[W,H]])h([b,N+.15,b+4,et-.15],k+.2,j-.2,_,1.7)}h([b,C,b+3,V],I,W,E).userData.keep=!0;for(let N=0;N<6;N++){let et=C+9+N*(V-C-18)/5,k=b+3;h([k,et-.8,k+.6,et+.8],I+4,W-3,w),f([k,W-4,et],[k+4.5,W-1,et],.5,w),f([k,I+6,et],[k+3.5,I+7.5,et],.5,w),c(new Ae(.9,10,8),w,k+4.5,W-1,et)}}{let{x:b,y:A}=Yn.vase,D=[],C=[14865076,12160872];c(new As([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(B=>new Ft(...B)),8),l(15855595,{roughness:.4,flatShading:!0,side:Re}),b,.3,A);let P=[[],[]];for(let B=0;B<11;B++){let V=B*2.4,F=5+B%4*2.6,H=92-B%5*7,I=new lt(Math.max(-11,Math.cos(V)*F),H,Math.sin(V)*F),W=new lt(0,28,0);D.push(new Gn(new Es(W,I),1,.3,5));for(let rt=0;rt<26;rt++){let N=.52+.5*rt/26,et=W.clone().lerp(I,N),k=rt*2.4,j=4.6*Math.sin(Math.PI*Math.min(1,(N-.46)/.62))+.8;P[B%3?0:1].push(new Gn(new Es(et,et.clone().add(new lt(Math.cos(k)*j,7,Math.sin(k)*j))),1,.55,4))}}c(ps(D),l(13085548),b,0,A),P.forEach((B,V)=>c(ps(B),l(C[V],{roughness:1}),b,0,A))}{let b=a(Ve(512,280,(V,F,H)=>{V.fillStyle="#b9a67a",V.fillRect(0,0,F,H),V.strokeStyle="#ddd2ba",V.lineCap="round";for(let I=0;I<26;I++){V.save(),V.translate(I%7*82+Math.floor(I/7)%2*40,Math.floor(I/7)*82+30),V.rotate(o()*6.283),V.lineWidth=4,V.beginPath(),V.moveTo(-46,0),V.quadraticCurveTo(0,-8,46,0),V.stroke(),V.lineWidth=6;for(let W=-4;W<5;W++)for(let rt of[-1,1]){let N=26-Math.abs(W)*3.4;V.beginPath(),V.moveTo(W*10,-3),V.lineTo(W*10+12,rt*N-3),V.stroke()}V.restore()}}),{roughness:1}),A=([V,F,H,I],W,rt)=>{let N=c(new Ge(H-V,I-F).rotateX(-Math.PI/2),rt,(V+H)/2,W,(F+I)/2);N.castShadow=!1};h(Yn.mats.leaves,.4,1.2,l(12166778,{roughness:1})),A(Yn.mats.leaves,1.3,b);{let[V,F,H,I]=Yn.niche,W=l(Yn.walls[1].color,{roughness:.9});h([V,F,H,I],0,.35,l(15131615,{roughness:.4})),h([V,F,V+.4,I],0,gn,W),h([H-.4,F,H,I],0,gn,W),h([V,F,H,I],gn-.4,gn,W)}h(Yn.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[D,C,P,B]=Yn.mats.entrance;h([D+3,C+3,P-3,B-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[A,D]]of Yn.charms.entries())f([A,D+6,y-1.4],[A,D+22,y-1.4],.3,l(b?3108755:12169892)),c(new Te(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),A,D,y-1.4),c(new Te(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),A,D,y-2.3);h([Yn.switches[0],y-1.6,Yn.switches[1],y-.4],101,109,w),h([675,y-1.6,683,y-.4],26,34,w);{let{y0:b,y1:A,z:D}=Yn.keys;h([g-1.6,b,g-.4,A],D,D+3,w);for(let C=b+3;C<A;C+=5)f([g-1.4,D,C],[g-3.4,D-2,C],.4,w)}let x=Yn.plafon,S=new le({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});v(u(x.r,x.r-2,6,S,x.x,e-7,x.y),c(new ln(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let $=Vn(i,x.x,e-12,x.y);return{refreshShadows:$.refresh,setCeiling(b,A,D=1){let C=x.power*(.3+.7*D);$.set(b,A,C),S.emissive.setRGB(...A.map(P=>P/255),pe),S.emissiveIntensity=b?.5+.5*D:0,S.opacity=b?.75:.4,p(b?n.eye("wiatrolap",C*x.adapt):1,Fi([{on:b,rgb:A,power:C}],.005),[s])}}}function vm({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=ni({root:i,mat:t,wallHeight:e,room:"garderoba"}),d=r(15328993,{roughness:.85}),p=r(4396863,{roughness:.12,metalness:.15}),v=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(za.walls);{let{rect:[_,E,w,x],h:S}=za.facing,$=(E+x)/2;l([_,E,w-6,x],.3,7,m),l([_,E,w-2,x],7,S,d),l([w-1.8,E+.2,w,$-.2],7.4,S-.2,d),l([w-1.8,$+.2,w-.4,x-.2],7.4,S-.2,v),l([w-.4,$+.5,w,x-.5],7.8,S-.6,r(11124939,{roughness:.08})),l([w+1.6,$-5,w+2.8,$-3.6],78,146,v);for(let b of[82,142])c([w,b,$-4.3],[w+2,b,$-4.3],.5,v)}{let{rect:[_,E,w,x],h:S}=za.left,$=(_+w)/2;l([_,E+6,w,x],.3,7,m),l([_,E+2,w,x],7,S,d);for(let[b,A]of[[_,_+1.8],[w-1.8,w]])l([b,E,A,E+2],7,S,d);for(let[b,A]of[[_+2,$-.2],[$+.2,w-2]])l([b,E+.2,A,E+2],7.4,S-.2,p)}let g=za.lamp,y=new le({color:16184302,roughness:.4,emissive:0,side:Re});f(a(5,5,3,d,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,v),o(new As([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(_=>new Ft(..._)),40),y,g.x,g.z,g.y));let T=Vn(i,g.x,g.z+2,g.y);return{refreshShadows:T.refresh,setCeiling(_,E,w=1){let x=g.power*(.3+.7*w);T.set(_,E,x),y.emissive.setRGB(...E.map(S=>S/255),pe),y.emissiveIntensity=_?.5+.5*w:0,u(_?s.eye("garderoba",x*g.adapt):1,Fi([{on:_,rgb:E,power:x}],.005),[n])}}}function Th(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new De},uLampAt:{value:new lt(t,n,e)},uLampColor:{value:new oe(0,0,0)}},h=d=>Number(d).toFixed(2),u=s.map(([d,p,v,m,g])=>`shade *= lampGap(vLampP, vec4(${h(d)}, ${h(p)}, ${h(v)}, ${h(m)}), ${h(g)});`).join(`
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
          }`)},d.customProgramCacheKey=()=>v+"|lamp"+u+r+l+a,d.needsUpdate=!0},set(d,p,v){c.uLampColor.value.setRGB(...p.map(m=>m/255),pe).multiplyScalar(d?v:0)}}}function bm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=ni({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),d=[];l(bh.walls);for(let{rect:[T,_,E,w],h:x,shelves:S,side:$}of bh.racks){let D=(...C)=>{r(...C).userData.stands=$};for(let[C,P]of[[T,1],[E,-1]])for(let[B,V]of[[_,1],[w,-1]]){let F=(z,it,ot)=>it>0?[z,z+ot]:[z-ot,z],[H,I]=F(C,P,3.5),[W,rt]=F(B,V,.35),[N,et]=F(C,P,.35),[k,j]=F(B,V,3.5);D([H,W,I,rt],1,x,h),D([N,k,et,j],1,x,h),D([H,k,I,j],.3,1,f)}for(let C=0;C<S;C++){let P=12+(x-13.2)*C/(S-1);for(let B of[_+.4,w-1.2])D([T+.4,B,E-.4,B+.8],P-4,P,h);for(let B of[T+.4,E-1.2])D([B,_+.4,B+.8,w-.4],P-4,P,h);D([T+1.3,_+1.3,E-1.3,w-1.3],P-1,P+.2,u),d.push([T,_,E,w,P])}}let{x:p,y:v,power:m}=bh.lamp,g=Th(i,[p,v,e-6],d);for(let T of[...a(),n])g.patch(T);let y=new le({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,y,p,e-2,v),o(4,4,.6,y,p,e-2.5,v)),{setCeiling(T,_,E=1){g.set(T,_,m*(.3+.7*E)),y.emissive.setRGB(..._.map(w=>w/255),pe),y.emissiveIntensity=T?1:0}}}function Sm(i,t,e){let n=t.length,s={uSoftInv:{value:new De},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new Je(r,l,o,a))},uSoftColor:{value:t.map(()=>new lt)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var Bb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Ef(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*Bb(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var wf=48;function Ah(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new ai(new Uint8Array(wf*4),1,wf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new ai(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=yn,f.needsUpdate=!0;let u=new He(i,new rn({map:l,alphaMap:h,transparent:!0,blending:as,depthWrite:!1,toneMapped:!1,side:Re,color:new oe(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Ef(f,wf,e,n,s).forEach((d,p)=>l.image.data.set([...d.map(v=>v*255),255],p*4)),l.needsUpdate=!0)}}}var zb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function kb(i){let t=String(i||"").trim(),[,e,n,s]=zb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function Mm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function wm(i){let{text:t,colors:e,ink:n}=kb(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function Em(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new De},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new lt(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new Ft(h,c))},uDownColor:{value:t.map(()=>new lt)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let d=new oe().setRGB(...u.map(p=>p/255),pe).multiplyScalar(f);for(let p=c;p<c+h;p++)l.uDownColor.value[p].set(d.r,d.g,d.b);l.uDownOn.value=l.uDownColor.value.some(p=>p.lengthSq()>0)}}}function Hb(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,d=Math.cos(f),p=Math.sin(f),v=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(v(d)*a,l,(c+h)/2+v(p)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new ze;return o.setAttribute("position",new de(n,3)),o.setAttribute("uv",new de(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var Tf=(i,t,e,n=i/2)=>{let s=new be,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new Oe(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function Tm({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:y,y:T,turn:_})=>{let E=(x=new ve)=>({g:x,b:(S,$,b,A,D=0)=>s(a(S,$,b,A,D,x)),c:(S,$,b,A,D,C,P)=>s(c(S,$,b,A,D,C,P,x)),r:(S,$,b,A)=>s(h(S,$,b,A,x)),a:(S,$,b=0,A=0,D=0)=>s(l(S,$,b,A,D,x)),l:(S,$,b)=>s(l(Hb(S,b),$,0,0,0,x)),face:(S,$,b,A)=>{let D=E();return D.g.position.set(S,$,b),D.g.rotation.x=-A,x.add(D.g),D}}),w=E();return w.g.position.set(y,e,T),w.g.rotation.y=_*Math.PI/180,t.add(w.g),w},f=o(1513242,{roughness:.4}),d=o(1052690,{roughness:.16}),p=o(658189,{roughness:.08}),v=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let y=u(n.airfryer),T=o(4144450,{roughness:.5}),_=o(12162668,{roughness:.28,metalness:.35}),E=(w,x,S)=>[w,x,-3-S,-3+S];y.l([E(.3,20.4,13.8),E(1.2,21.4,14.8),E(3,21.8,15.4)],f,5),y.l([E(3,21.8,15.4),E(17,22.1,15.7)],T,5),y.l([E(17,22.2,15.8),E(18.4,22.2,15.8)],d,5),y.l([E(18.4,22.1,15.7),E(26.4,21.1,14.7),E(28.2,20.5,14.1),E(29,19.4,13)],T,5),y.l([E(29,19.5,13.1),E(30.8,19.5,13.1),E(31.4,18.9,12.5)],p,5),y.b([-.12,12,.12,12.75],3,17,f);for(let w of[-10.6,10.6])y.a(new Te(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,w,14.2,14.6),y.a(Tf(4.4,13.6,1.1),_,w,9.6,16.8)}{let y=u(n.coffee),T=-2.6;y.b([-11.8,-21.4,11.8,5],.4,34,d,1.2),y.b([-11.8,3,11.8,14.6],18.6,34,d,1.4),y.b([-11.8,4,-10.4,13],4,19.5,d,.4),y.b([10.4,4,11.8,13],4,19.5,d,.4),y.b([-11.8,4,11.8,21.4],.4,4.6,f,1),y.b([-10.2,6,10.2,20],4.6,4.9,v);for(let _=-9;_<=9;_+=1.5)y.b([_-.35,6.4,_+.35,19.6],4.9,5.05,f);y.a(Tf(9.4,15.4,.3,2),m,T,25.8,14.4),y.a(Tf(8.2,14.2,.4,1.5),p,T,25.8,14.6),y.b([T-3.2,15,T+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let _ of[-2,2])for(let E=0;E<4;E++)y.b([T+_-.8,15,T+_+.8,15.42],20.6+E*1.8,21.2+E*1.8,m);y.b([T-3,9.6,T+3,14],15.4,19,d,.8);for(let _ of[-1.3,1.3])y.c(.55,.55,2.4,m,T+_,13.4,12.4);y.b([-10,-5,10,12.4],34,34.3,f,.1);for(let _=-4;_<=11.6;_+=1.7)y.b([-9.4,_-.3,9.4,_+.3],34.3,34.7,v,.1);y.b([-10,-20,10,-6.4],34,34.8,f,.35),y.b([-3,-8.6,3,-7.4],34.8,35.3,d,.2)}{let y=u(n.thermomix),T=o(16053490,{roughness:.16}),_=1.5;y.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],T,3),y.l([[12,6.2,_-6.2,_+6.2],[30.2,9.9,_-9.9,_+9.9],[30.8,10.2,_-10.2,_+10.2]],v,2),y.l([[30.6,10.5,_-10.5,_+10.5],[31.8,10.5,_-10.5,_+10.5],[32.8,8.6,_-8.6,_+8.6],[33,4.4,_-4.4,_+4.4]],f,2),y.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,_),y.c(2.6,2.6,.1,v,0,34.6,_),y.l([[14.5,1.5,_+6,_+8.4],[20,1.9,_+7,_+10.4],[27,2.4,_+8.4,_+12.4],[31,2.7,_+8.6,_+13],[32,2.2,_+8.6,_+12.4]],f,3);for(let x of[-11.4,11.4])y.r([x,31,-4],[x,31,5.5],1.35,f),y.a(new Ae(1.35,14,10),f,x,31,5.5);let E=y.face(-1.6,7.6,14.9,.52);E.b([-8.4,-1.4,8.4,.7],-5.3,5.3,T,.6),E.b([-7.2,.2,7.2,.9],-4.4,4.4,p,.15);let w=y.face(10.2,7.8,13.6,.52);w.a(new Te(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),w.a(new Te(1.9,1.9,.3,28).rotateX(Math.PI/2),T,0,0,1.7)}{let y=u(n.soda);y.b([-6.5,-10,6.5,0],.4,42,d,2.4),y.b([-6.5,-8,6.5,9],29,43,d,2.6),y.b([-6.5,-8,6.5,9],.4,2.4,d,.8),y.c(3.8,4.2,20,r,0,2.6,3.4),y.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let y=u(n.kettle);y.c(8,8.3,2.6,g,0,.2,0),y.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),y.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),y.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),y.a(new Gn(new li([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([T,_])=>new lt(T,_,0))),32,1.15,10),g),y.b([-2.1,6,2.1,7.5],15.6,18.4,new rn({color:4156415,toneMapped:!1}));for(let T of[-1.2,1.2])for(let _ of[11.6,13.6])y.b([T-.6,6.4,T+.6,7.8],_,_+.6,v);y.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var Am=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function Rm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,d=(K,X,ct=i)=>{let gt=new ve;return gt.userData.tap=[K,X],ct.add(gt),gt},p=d("surface","kuchnia"),v=K=>(K.userData.stands=-1,K),m=t.track(new le({color:15855854,roughness:.1})),g=t.track(new le({color:723725,roughness:.08})),y=s(11118500,{roughness:.8}),T=s(15658475,{roughness:.3}),_=s(1315862,{roughness:.95}),E=s(1513242,{roughness:.4}),w=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),S=s(3816255,{roughness:.45}),$=s(12618316,{roughness:.6});h(on.walls);let b=220,A=64,D=Ve(1024,300,(K,X,ct)=>{K.fillStyle="#c99a62",K.fillRect(0,0,X,ct);for(let st=0;st<420;st++)K.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][st%3]},${.08+f()*.16})`,K.fillRect(f()*X-100,f()*ct,120+f()*420,1+f()*3);let gt=(st,ut,bt,Yt,nt)=>{K.strokeStyle=`rgba(74,44,20,${nt})`,K.lineWidth=Yt,K.beginPath(),K.moveTo(st,ut),K.bezierCurveTo(st+bt*.3,ut+f()*8-4,st+bt*.6,ut+f()*8-4,st+bt,ut+f()*6-3),K.stroke()};for(let st=0;st<46;st++)gt(f()*X,f()*ct,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let st=0;st<7;st++){let ut=f()*X,bt=20+f()*(ct-40);K.fillStyle="rgba(88,54,26,.55)",K.beginPath(),K.ellipse(ut,bt,7,4,0,0,7),K.fill();for(let Yt of[-7,7])gt(ut-40,bt+Yt,80,1,.3)}});D.wrapS=D.wrapT=wn;let C=r(D,{roughness:.45}),P=(K,X,ct=p)=>{let{position:gt,normal:st,uv:ut}=K.attributes;for(let bt=0;bt<gt.count;bt++){let Yt=[gt.getX(bt),gt.getZ(bt)],nt=Math.abs(X?st.getZ(bt):st.getX(bt))>.7;ut.setXY(bt,(nt?gt.getY(bt):Yt[X])/b,(Math.abs(st.getY(bt))>.7||nt?Yt[1-X]:gt.getY(bt))/A)}return o(K,C,0,0,0,ct)},B=([K,X,ct,gt],st,ut)=>new Ne(ct-K,ut-st,gt-X).translate((K+ct)/2,(st+ut)/2,(X+gt)/2),[V,,F,H]=on.room,{depth:I,top:W,thick:rt,plinth:N,upper:et}=on,k=W-rt,j={e:(K,X,ct,gt)=>[F-gt,K,F-ct,X],w:(K,X,ct,gt)=>[V+ct,K,V+gt,X],s:(K,X,ct,gt)=>[K,H-gt,X,H-ct]},z=(K,X,ct,gt,st,ut,bt=m)=>l(j[K](X+.2,ct-.2,ut-1.9,ut),gt,st,bt,.3,p),it=(K,X,ct,gt,st)=>st.slice(1).forEach((ut,bt)=>v(z(K,X,ct,st[bt]+.2,ut-(bt<st.length-2?1.8:.4),gt))),ot=(K,X,ct,gt=k)=>{v(l(j[K](X,ct,.5,I-2),N,gt,y,0,p)),v(P(B(j[K](X,ct,.5,I-6),.4,N),K==="s"?0:1))},pt=on.east,_t=on.west,vt=on.south,Rt=H-I;ot("s",V+I-2,F-I+2),ot("e",pt.tower[1],H-.5),ot("w",_t.end,_t.bowl[1]-2),ot("w",_t.bowl[1]-2,_t.bowl[3]+2,76),ot("w",_t.bowl[3]+2,H-.5),v(l(j.w(_t.bowl[1]-2,_t.bowl[3]+2,.5,3),76,k,y,0,p));let ht=[N+.3,k-2];{let K=F-I-vt.filler;for(let X of vt.doors)v(z("s",K-X,K,...ht,I)),K-=X;for(let[X,ct]of[[F-I-vt.filler,F-I],[V+I,K]])v(z("s",X,ct,...ht,I-.6))}for(let K of["e","w"])v(z(K,Rt-5,Rt,...ht,I-.6));v(z("e",pt.tower[1],pt.hob[0],...ht,I)),it("e",...pt.hob,I,[N,...on.drawers,k]),v(z("w",_t.split,Rt-5,...ht,I)),it("w",_t.end,_t.split,I,[N,...on.drawers,k]),v(l(j.w(_t.end-1.8,_t.end,.5,I),.4,k,T,.2,p));let G=qn.find(K=>K.id==="kuchnia"),O=I+2,L=_t.bowl,U=(K,X)=>{let ct=st=>st.map(ut=>new Ft(...ut)),gt=new be(ct(K));return X&&gt.holes.push(new Sn(ct(X))),new Oe(gt,{depth:rt,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,W,0)},Z=([K,X,ct,gt])=>[[K,X],[ct,X],[ct,gt],[K,gt]],Q=H-.5;v(P(U(Z([V+.5,_t.end-1.8,V+O,Q]),Z([L[0]+1,L[1]+1,L[2]-1,L[3]-1])),1)),v(P(U(Z([F-O,pt.tower[1],F-.5,Q])),1)),v(P(U(Z([V+O+.1,H-O,F-O-.1,Q])),0)),P(U(Z([G.rect[0]+.2,Q,G.rect[2]-.2,G.rect[3]-G.depth-3.6])),0),P(B(j.e(pt.tower[1],Q,.5,1.6),W,et.z0),1),P(B(j.w(_t.end,Q,.5,1.6),W,et.z0),1);for(let[K,X]of[[V+1.6,G.rect[0]],[G.rect[2],F-1.6]])P(B(j.s(K,X,.5,1.6),W,et.z0),0);for(let[K,X]of[["e",pt.uppers],["w",_t.uppers]]){let ct=et.mid;l(j[K](X[0],X.at(-1),.5,et.depth-2),et.z0,et.z1,T,0,p),X.slice(1).forEach((gt,st)=>{z(K,X[st],gt,et.z0+.1,ct-1.8,et.depth),z(K,X[st],gt,ct+.2,et.z1,et.depth)})}{let[K,X]=pt.tower,ct=on.towerH,gt=(Ot,Zt,Jt,Bt=I)=>z("e",K,X,Ot,Zt,Bt,Jt),st=F-I;l(j.e(K,X,.5,I-2),N,ct,T,0,p),P(B(j.e(K,X,.5,I-6),.4,N),1),gt(N+.2,36.4,m),gt(38.3,65.4,m),gt(65.4,68.2,T,I-1.5);let ut=[68.7,128.2],bt=[129.7,169];gt(...ut,g,I+.4),gt(...bt,g,I+.4),gt(171.9,ct,m);let Yt=new rn({color:16722464,toneMapped:!1}),nt=st-.55,yt=(Ot,Zt,Jt,Bt,Pt,Nt=.2)=>{let Ut=l([nt-Nt,Ot,nt+.2,Zt],Jt,Bt,Pt,0,p);return Ut.castShadow=!1,Ut},Mt=s(2500394,{roughness:.15}),Dt=s(3947841,{roughness:.4});yt(K+9,X-9,78.5,110.5,Mt),yt(K,X,116.7,117.2,Dt),yt(K+26,K+34,121.5,123.5,Yt,.25),l([st-5,K+5,st-3.4,X-5],113,114.5,E,.5,p);for(let Ot of[K+7,X-7])l([st-3.6,Ot-1,st,Ot+1],113.2,114.3,E,0,p);yt(K+11,X-23,139.5,154.5,Mt),yt(X-14.2,X-13.8,bt[0]+.5,bt[1]-.5,Dt),yt(X-10,X-4.5,160.5,162.7,Yt,.25);for(let Ot=0;Ot<6;Ot++)yt(X-8.5,X-6,140.5+Ot*2.8,140.9+Ot*2.8,Dt)}let tt=new le({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),mt=new le({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[K,X,ct,gt]=on.display.rect,st=on.display.h,ut=[92,130];for(let nt of[[K,X+2,K+1.8,gt],[ct-1.8,X+2,ct,gt]])l(nt,N,st,T,0,p);l([K+1.8,gt-1.5,ct-1.8,gt],N,st,$,0,p),l([K,X+2,ct,gt],st-1.8,st,T,0,p),P(B([K+1,X+6,ct,gt],.4,N),0);for(let nt of[N,48,ut[0]-1.8,110,ut[1],160,190])P(B([K+1.8,X+2.4,ct-1.8,gt-1.5],nt,nt+1.8),0);P(B([(K+ct)/2-.9,X+2.4,(K+ct)/2+.9,gt-1.5],ut[0],ut[1]),0);for(let[nt,yt]of[[N+.3,ut[0]-2],[ut[1]+2,st]]){let Mt=(Ot,Zt,Jt,Bt)=>[[Ot,Zt],[Jt,Zt],[Jt,Bt],[Ot,Bt]].map(Pt=>new Ft(...Pt)),Dt=new be(Mt(K,nt,ct,yt));Dt.holes.push(new Sn(Mt(K+7,nt+7,ct-7,yt-7))),o(new Oe(Dt,{depth:2,bevelEnabled:!1}),m,0,0,X,p),o(new Ge(ct-K-14,yt-nt-14).rotateY(Math.PI),tt,(K+ct)/2,(nt+yt)/2,X+1,p).castShadow=!1}let bt=(nt,yt,Mt,Dt,Ot)=>{a(Dt,Dt*.8,Ot,mt,nt,Mt,yt,p).castShadow=!1},Yt=(K+ct)/2;for(let nt of[131.8,161.8,191.8])for(let yt of[-9,0,9])bt(Yt+yt,X+15,nt,3.2,11);for(let[nt,yt]of[[-9,111.8],[9,111.8]])bt(Yt+nt,X+14,yt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([nt,yt],Mt)=>{let Dt=Yt+(Mt%2?7:-7),Ot=Mt<2?N+1.8:49.8;a(3.6,3.6,17,s(nt,{roughness:.15}),Dt,Ot,X+15,p),a(1.3,3.4,5,s(nt,{roughness:.15}),Dt,Ot+17,X+15,p),a(1.4,1.4,5,s(yt,{roughness:.4}),Dt,Ot+22,X+15,p)})}{let[K,X,ct]=on.fridge.at,{h:gt,d:st,split:ut}=on.fridge,bt=K+st,Yt=6;l([K,X+.3,bt-7.5,ct-.3],2,gt-1,_,.5,p),l([bt-7,X+.5,bt-2,ct-.5],.4,Yt,E,0,p);for(let[Bt,Pt]of[[X,ut-.3],[ut+.3,ct]])l([bt-7,Bt,bt,Pt],Yt,gt,g,1.6,p);for(let Bt of[ut-4,ut+4]){l([bt+2.6,Bt-1.3,bt+4.6,Bt+1.3],66,142,g,.8,p);for(let Pt of[69,139])l([bt-.5,Bt-1,bt+3,Bt+1],Pt-1.5,Pt+1.5,E,0,p)}let nt=(Bt,Pt,Nt,Ut,jt,Qt=.25)=>{let ee=l([bt-.4,Bt,bt+Qt,Pt],Nt,Ut,jt,0,p);return ee.castShadow=!1,ee},[yt,Mt]=[ut+9,ct-5];nt(yt,Mt,74,124,S,.35),nt(yt+1.2,Mt-1.2,75.2,109,s(328966,{roughness:.6}),.45),nt(yt+1.2,Mt-1.2,75.2,77.5,S,1.6);for(let Bt of[yt+8,Mt-8])nt(Bt-2.6,Bt+2.6,98,108,w,.9);let Dt=new rn({color:3842303,toneMapped:!1});nt((yt+Mt)/2+.4,(yt+Mt)/2+1.8,115,116.4,Dt,.5);let Ot=s(3816255,{roughness:.4}),[Zt,Jt]=[X+3.5,ut-7.5];for(let Bt of[90,124])nt(Zt,Jt,Bt,Bt+.4,Ot);for(let Bt of[Zt,Jt])nt(Bt-.2,Bt+.2,90,124.4,Ot);nt(X+4,X+12,gt-9,gt-8,w)}v(l([F-56.8,(pt.hob[0]+pt.hob[1])/2-29.5,F-4.8,(pt.hob[0]+pt.hob[1])/2+29.5],W,W+.6,s(789518,{roughness:.35}),.2,p));{let[K,X,ct,gt]=_t.sink,[st,ut]=_t.tap,bt=W+.9,Yt=s(13948634,{roughness:.18,metalness:.5}),nt=s(1052947,{roughness:.6}),yt=new be(Z(_t.sink).map(jt=>new Ft(...jt)));yt.holes.push(new Sn(Z([L[0]+.6,L[1]+.6,L[2]-.6,L[3]-.6]).map(jt=>new Ft(...jt)))),v(o(new Oe(yt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,bt,0,p)),v(t.tub(L,77,bt-.1,78.6,.8,4,x));for(let jt of[11,18.4,25.7,33])v(l([K+jt-.8,L[3]+.4,K+jt+.8,gt-3.3],bt-.2,bt+.35,x,.25,p));for(let[jt,Qt,ee,$e]of[[K+3.3,gt-3.4,ct-3.3,gt-3.1],[K+3.2,L[3],K+3.5,gt-3.2],[ct-3.5,L[3],ct-3.2,gt-3.2]])v(l([jt,Qt,ee,$e],bt,bt+.06,nt,0,p));let Mt=(L[0]+L[2])/2,Dt=L[1]+26;v(a(5.7,5.7,.4,w,Mt,78.6,Dt,p)),v(a(3.9,3.9,.1,nt,Mt,79,Dt,p)),v(a(1.9,1.9,.5,Yt,Mt,79,Dt,p)),v(a(2,2,.5,Yt,K+37.5,bt,ut,p));let Ot=new ve;Ot.position.set(st,bt,ut),Ot.rotation.y=Math.atan2(ut-Dt,Mt-st)+.25,p.add(Ot);let Zt=(...jt)=>v(a(...jt,Ot)),Jt=7.65,Bt=23.15;Zt(2.65,2.65,.9,Yt,0,0,0),Zt(2.25,2.25,8.4,x,0,.9,0),Zt(1.2,1.2,Bt-9.3,x,0,9.3,0);let Pt=170*Math.PI/180;v(o(new ln(Jt,1.2,12,28,Pt).rotateY(Math.PI),x,Jt,Bt,0,Ot));let Nt=Jt-Math.cos(Pt)*Jt,Ut=Bt+Math.sin(Pt)*Jt;v(c([Nt,Ut,0],[Nt+Math.sin(Math.PI-Pt)*1.8,Ut-1.8,0],1.22,Yt,Ot)),v(c([0,4.4,0],[-6.8,4.4,0],2.05,x,Ot)),v(c([-5.7,5,0],[-5.7,11.9,0],.55,x,Ot))}Tm({kit:t,room:p,top:W,tops:on.tops,low:v,clear:mt});let Tt=s(15722972,{roughness:1});t.blind(on.blind,H,-1,Tt,s(9077624,{roughness:.5,metalness:.3}));let ft=d("lamp","gwiazdy_kuchnia",e),Y=new le({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),qt=new le({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});ft.userData.wall=[1,H];let Vt=new rn({map:Ve(64,64,(K,X)=>{let ct=K.createRadialGradient(X/2,X/2,0,X/2,X/2,X/2);ct.addColorStop(0,"rgba(214,232,255,1)"),ct.addColorStop(.22,"rgba(120,176,255,.75)"),ct.addColorStop(1,"rgba(120,176,255,0)"),K.fillStyle=ct,K.fillRect(0,0,X,X)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let K=on.blind,X=H-4,ct=[],gt=yt=>(yt.castShadow=!1,ft.add(yt),yt);on.stars.forEach(([yt,Mt,Dt],Ot)=>{let Zt=Dt?11:6,Jt=Zt*.42,Bt=(Ut,jt)=>Array.from({length:10},(Qt,ee)=>{let $e=Math.PI/2+ee*Math.PI/5,In=ee%2?jt:Ut;return new Ft(Math.cos($e)*In,Math.sin($e)*In)}),Pt=new be(Bt(Zt,Jt));Dt&&Pt.holes.push(new Sn(Bt(Zt*.72,Jt*.72)));let Nt=gt(new He(new Oe(Pt,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),Y));Nt.position.set(yt,Mt,X),Nt.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][Ot%8];for(let Ut=0;Ut<10;Ut++)if(Dt||Ut%2===0){let jt=Math.PI/2+Ut*Math.PI/5,Qt=(Ut%2?Jt:Zt*(Dt?.8:.6))*(Dt?.88:1),ee=Math.cos(jt)*Qt;ct.push([yt+ee*Math.cos(Nt.rotation.y),Mt+Math.sin(jt)*Qt,X-ee*Math.sin(Nt.rotation.y)])}c([yt,Mt+Zt,X],[yt,K.z-2,X],.15,Tt,ft).castShadow=!1;for(let Ut=Mt+Zt+8,jt=Ot;Ut<K.z-4;Ut+=10,jt++)ct.push([yt+(jt%2?1.6:-1.6),Ut,X]);gt(new He(new Ae(Dt?11:7,8,6),Ri)).position.set(yt,Mt,X)});let st=new De,ut=gt(new Qn(new Ae(.75,8,6),qt,ct.length));ct.forEach(([yt,Mt,Dt],Ot)=>ut.setMatrixAt(Ot,st.makeTranslation(yt,Mt,Dt)));let bt=H-12,Yt=ct.filter(([yt,Mt])=>yt>K.span[0]+3&&yt<K.span[1]-3&&Mt>K.bottom&&Mt<K.z-9),nt=gt(new Qn(new Ge(7,7).rotateY(Math.PI),Vt,Yt.length));nt.raycast=()=>{},nt.receiveShadow=!1,Yt.forEach(([yt,Mt],Dt)=>nt.setMatrixAt(Dt,st.makeTranslation(yt,Mt,bt)))}let Xt=on.pendant,kt=s(15790060,{roughness:.5}),ie=s(12884554,{roughness:.3,metalness:.45}),Kt={},he=K=>K.traverse(X=>{X.isMesh&&(X.castShadow=!1)});{let K=d("lamp","kuchnia_sufit"),X=Xt.a/2,ct=st=>[Xt.x-st,Xt.y-st,Xt.x+st,Xt.y+st],gt=Kt.kuchnia_sufit=new le({color:16052972,roughness:.4,emissive:0});l(ct(6),n-3.4,n-.4,kt,.4,K),l(ct(3),n-4,n-3.4,$,0,K),c([Xt.x,n-4,Xt.y],[Xt.x,Xt.z+Xt.h,Xt.y],.3,kt,K),l(ct(X),Xt.z,Xt.z+11,kt,.2,K),l(ct(X+.1),Xt.z+11,Xt.z+14.5,$,0,K),l(ct(X),Xt.z+14.5,Xt.z+Xt.h,kt,.2,K),o(new Te(X-.6,X-.6,.6,24),gt,Xt.x,Xt.z-.1,Xt.y,K),o(new Ae(16,10,8).scale(1,1.6,1),Ri,Xt.x,Xt.z+18,Xt.y,K),he(K)}{let K=d("lamp","kuchnia_blat"),X=Kt.kuchnia_blat=new le({color:16052972,roughness:.4,emissive:0});for(let ct of on.spots.xs)a(4.8,4.8,11,kt,ct,n-11.4,on.spots.y,K),a(4.2,4.2,.5,ie,ct,n-11.7,on.spots.y,K),a(2.9,2.9,.4,X,ct,n-11.95,on.spots.y,K),o(new Ae(12,10,8),Ri,ct,n-7,on.spots.y,K);he(K)}let R=Em(i,[{at:[Xt.x,Xt.y,Xt.z-.5],inner:.72,outer:.05},...on.spots.xs.map(K=>({at:[K,on.spots.y,n-12],inner:.93,outer:.5}))],[[V,_t.end,V+O,H,W-.5],[F-O,pt.tower[1],F,H,W-.5],[V,H-O,F,H,W-.5],[V,_t.end,V+et.depth,H,et.z0+.5],[F-et.depth,pt.tower[1],F,H,et.z0+.5]],[V,552]),M=K=>{let X=K.onBeforeCompile,ct=K.customProgramCacheKey(),gt=st=>st.toFixed(2);K.onBeforeCompile=(st,ut)=>{X.call(K,st,ut),st.fragmentShader=st.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${gt(H)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${gt(G.rect[0])}, ${gt(G.rect[0]+6)}, q.x) * (1.0 - smoothstep(${gt(G.rect[2]-6)}, ${gt(G.rect[2])}, q.x)) * smoothstep(${gt(W)}, ${gt(W+6)}, q.y) * (1.0 - smoothstep(${gt(on.blind.bottom-6)}, ${gt(on.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${R.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},K.customProgramCacheKey=()=>ct+"|lakier",K.needsUpdate=!0},at={kuchnia_sufit:{power:Xt.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:on.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(K){R.patch(K),(K===m||K===g)&&M(K)},lamps:Object.values(at),setLamp(K,X,ct=[255,255,255],gt=1){let st=X?.3+.7*gt:0;if(K==="gwiazdy_kuchnia"){qt.emissiveIntensity=1.6*st,Y.emissiveIntensity=.55*st,Vt.opacity=.8*st;return}let ut=at[K];Object.assign(ut,{on:X,rgb:ct,level:ut.power*st}),R.set(ut.first,ut.count,ct,ut.level),Kt[K].emissive.setRGB(...ct.map(bt=>bt/255),pe),Kt[K].emissiveIntensity=st}}}var Cm=["jadalnia_2","jadalnia_1"];function Pm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=77,f=()=>(u=u*16807%2147483647)/2147483647,d=(G,O,L=i)=>{let U=new ve;return U.userData.tap=[G,O],L.add(U),U},p=d("surface","jadalnia"),v=s(15921389,{roughness:.22}),m=s(1776414,{roughness:.42}),g=s(723725,{roughness:.7}),y=s(12172480,{roughness:.25,metalness:.45}),T=s(15000287,{roughness:.4});h(fs.walls);let{x:_,y:E,l:w,w:x,h:S}=fs.table,$=t.track(v.clone());$.roughness=.08;{let G=r(Ve(64,256,(U,Z,Q)=>{U.fillStyle="#b89d80",U.fillRect(0,0,Z,Q);for(let tt=0;tt<90;tt++)U.fillStyle=`rgba(${f()<.5?"120,92,66":"214,190,162"},${.1+f()*.18})`,U.fillRect(f()*Z,f()*Q,1+f()*2,30+f()*120)}),{roughness:.7});l([_-w/2,E-x/2,_+w/2,E+x/2],S-4,S,$,.4,p);let O=l([_-62,E-28,_+62,E+28],S-12,S-4,v,0,p).geometry.attributes.position;for(let U=0;U<O.count;U++)O.getY(U)<0&&O.setXYZ(U,O.getX(U)*.985,O.getY(U),O.getZ(U)*.96);l([_-55,E-27,_+55,E+27],.4,4.4,v,.3,p);let L=(U,Z,Q)=>{let Tt=new be([[-Z*34-11,S-12],[-Z*34+11,S-12],[Z*34+11,4.4],[Z*34-11,4.4]].map(qt=>new Ft(...qt))),ft=new Oe(Tt,{depth:15,bevelEnabled:!1}),Y=ft.attributes.uv;for(let qt=0;qt<Y.count;qt++)Y.setXY(qt,Y.getX(qt)/60,Y.getY(qt)/90);o(ft,Q,_,0,U,p)};L(E-16,1,G),L(E+1,-1,v)}let b=s(3107381,{roughness:.55,side:Re}),A=s(4950591,{roughness:.55,side:Re}),D=s(15987170,{roughness:.7,side:Re}),C=(G,O,L,U,Z)=>{let Q=[],tt=[];for(let{a:ft,reach:Y,rise:qt,sag:Vt,width:Xt,from:kt}of G){let ie=Math.cos(ft),Kt=Math.sin(ft),he=M=>[Y*M**1.25,qt*Math.sin(M*Vt)/Math.sin(Math.min(Vt,Math.PI/2))],R=Q.length/3;for(let M=0;M<=9;M++){let at=M/9,[K,X]=he(at),ct=(at-kt)/(1-kt),gt=ct<=0?.35:Math.max(.3*(1-ct),Xt/2*Math.sin(Math.PI*Math.min(1,ct)**.75));for(let st of[-1,0,1])Q.push(ie*K-Kt*st*gt,X+Math.abs(st)*gt*.28,Kt*K+ie*st*gt);if(M<9)for(let st of[0,1]){let ut=R+M*3+st;tt.push(ut,ut+3,ut+1,ut+1,ut+3,ut+4)}}}let Tt=new ze;return Tt.setAttribute("position",new de(Q,3)),Tt.setIndex(tt),Tt.computeVertexNormals(),o(Tt,O,L,U,Z,p)},P=({x:G,y:O,r:L,h:U,leaves:Z,blooms:Q},tt)=>{let mt=Array.from({length:Z},(Tt,ft)=>{let Y=(ft+.5)/Z;return{a:ft*2.4+f()*.3,reach:L*(.3+.7*Y)*(.88+f()*.12),rise:U*(1-.5*Y)*(.88+f()*.12),sag:1.45+Y*.95,width:L*(.27+f()*.07),from:.4}});C(mt.filter((Tt,ft)=>ft%3),b,G,tt,O),C(mt.filter((Tt,ft)=>ft%3===0),A,G,tt,O),C(Array.from({length:Q},(Tt,ft)=>({a:.6+ft*2.3,reach:L*.5,rise:U*1.12,sag:1.5,width:L*.2,from:.8})),D,G,tt,O)};{let G=fs.plant,O=s(13213770,{roughness:.25,metalness:.45});a(5.6,5,7.5,m,G.x,S,G.y,p),a(5.7,5.6,4,O,G.x,S+7.5,G.y,p),P(G,S+10);let L=fs.floorPlant;a(17,13,28,s(9277588,{roughness:.6}),L.x,.4,L.y,p),a(15.5,15.5,.6,s(3812386,{roughness:1}),L.x,28,L.y,p),P(L,27)}let B=new ve;e.add(B);let V=s(12850716,{roughness:.95}),F=new le({transparent:!0,roughness:1,map:Ve(256,256,Gb)});t.track(F);let H=43,I=56,W=.13,rt=et(),N=(G,O,L)=>{let U=ft=>{let Y=new ve;return Y.position.set(G,0,O),Y.rotation.y=L,ft.add(Y),Y},Z=U(p),Q=(ft,Y,qt,Vt,Xt=0,kt=Z)=>o(ft,Y,qt,Vt,Xt,kt);Q(rt.sled,y,0,.4),Q(rt.legBack,T,0,0),Q(rt.legFront,m,0,0),Q(rt.seat,m,0,0);let tt=new ve;tt.position.set(-19,44,0),tt.rotation.z=W,Z.add(tt),Q(rt.pad,m,-2.2,0,0,tt),Q(rt.shell,v,-4.2,0,0,tt);for(let ft of[10,17,24,31,38])Q(rt.seam,g,1.85,ft,0,tt);Q(rt.handle,y,-1,I-1.6,0,tt);let mt=U(B),Tt=new ve;Tt.position.copy(tt.position),Tt.rotation.copy(tt.rotation),mt.add(Tt),Q(rt.cover,V,-1.2,I-21.6,0,Tt),Q(rt.print,F,-6.35,I-23,0,Tt).castShadow=!1};for(let G of fs.chairs)N(G,E-fs.seat,-Math.PI/2),N(G,E+fs.seat,Math.PI/2);function et(){let G=kt=>new be(kt.map(ie=>new Ft(...ie))),O=(kt,ie,Kt)=>new Oe(kt,{depth:ie-2*Kt,bevelEnabled:Kt>0,bevelThickness:Kt,bevelSize:Kt,bevelOffset:-Kt,bevelSegments:3,curveSegments:16}).translate(0,0,Kt),L=H/2,U=H/2-3,Z=G([[-U,0],[U,0],[L,I],[8.5,I]]);Z.absarc(0,I,8.5,0,Math.PI,!0),Z.lineTo(-L,I),Z.closePath();let Q=(kt,ie=0)=>kt.rotateY(Math.PI/2).translate(ie,0,0),tt=[17,38],mt=[-19,3],Tt=Math.hypot(tt[0]-mt[0],tt[1]-mt[1]),ft=Math.atan2(tt[0]-mt[0],tt[1]-mt[1]),Y=(kt,ie)=>Q(O(G([[-10.5,0],[10.5,0],[19.5,Tt],[-19.5,Tt]]),kt,0)).translate(ie,0,0).rotateZ(-ft).translate(mt[0],mt[1],0),qt=new be;qt.moveTo(-21,40),qt.lineTo(-21,47),qt.quadraticCurveTo(0,45,14,47),qt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),qt.lineTo(13,35),qt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),qt.closePath();let Vt=new be;Vt.moveTo(24,-19),Vt.lineTo(-8,-19),Vt.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Vt.lineTo(24,19),Vt.lineTo(24,15.5),Vt.lineTo(-8,15.5),Vt.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Vt.lineTo(24,-15.5),Vt.closePath();let Xt=G([[-L+1.5,-21],[L-1.5,-21],[L+1,23],[-L-1,23]]);return{pad:Q(O(Z,4,1.4)),shell:Q(O(Z,2,.4)),handle:new Te(1,1,18,14).rotateX(Math.PI/2),seam:new Ne(.2,.7,H-5),legBack:Y(1.6,-1.6),legFront:Y(2.2,0),seat:O(qt,H-2,1).translate(0,0,-(H-2)/2),sled:new Oe(Vt,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:Q(O(Xt,9.6,2.4),-4.8),print:new Ge(38,38).rotateY(-Math.PI/2)}}let k=fs.pendants,j=s(2500138,{roughness:.35,metalness:.3}),z={},it=l([_-k.step-5,E-4,_+k.step+5,E+4],n-3.5,n-.5,m,0,p);it.castShadow=!1,it.raycast=()=>{};let ot=new le({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),pt=(()=>{let L=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Q,tt])=>new lt(Q*14.5,11.5,tt*14.5)),U=L.map(Q=>new lt(Q.x*1.08,-11.5,Q.z*1.08)),Z=new lt(0,11.5-1.5,0);return L.flatMap((Q,tt)=>{let mt=(tt+1)%4,Tt=Q.clone().add(L[mt]).multiplyScalar(.5).lerp(Z,.45);return[[Q,U[mt]],[L[mt],U[tt]],[Q,Tt],[Tt,L[mt]]]})})();for(let[G,O,L]of[["jadalnia_2",[-k.step,k.step],k.power2],["jadalnia_1",[0],k.power1]]){let U=d("lamp",G),Z=new le({color:16052972,roughness:.4,emissive:0});for(let Q of O){let tt=_+Q,mt=[c([tt,n-3,E],[tt,k.z+13,E],.35,j,U),a(1.3,1.3,4,j,tt,k.z+11,E,U),a(4.8,4.8,2.4,y,tt,k.z+8.6,E,U)],Tt=new Qn(new Te(.42,.42,1,6),j,pt.length),ft=new En;pt.forEach(([Y,qt],Vt)=>{ft.position.copy(Y).add(qt).multiplyScalar(.5),ft.scale.set(1,Y.distanceTo(qt),1),ft.quaternion.setFromUnitVectors(new lt(0,1,0),qt.clone().sub(Y).normalize()),ft.updateMatrix(),Tt.setMatrixAt(Vt,ft.matrix)}),Tt.position.set(tt,k.z,E),U.add(Tt),mt.push(o(new Ae(10,32,22),ot,tt,k.z,E,U),o(new Ae(3.6,20,14),Z,tt,k.z+.5,E,U),o(new Ae(15,12,8),Ri,tt,k.z,E,U));for(let Y of mt)Y.castShadow=!1}z[G]={opal:Z,power:L,on:!1,rgb:[255,255,255],level:0}}let _t=Th(i,[_,E,k.z],[[_-w/2,E-x/2,_+w/2,E+x/2,S-1]],{fade:1.25,base:.1,open:!0,near:190}),vt={value:[-k.step,0,k.step].map(G=>new Je(_+G,k.z,E,0))},Rt={value:new oe},ht=G=>{let O=G.onBeforeCompile,L=G.customProgramCacheKey(),U=tt=>tt.toFixed(2),Z=qn.find(tt=>tt.id==="jadalnia"),Q=fs.plant;G.onBeforeCompile=(tt,mt)=>{O.call(G,tt,mt),Object.assign(tt.uniforms,{uShine:vt,uShineTint:Rt}),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${U(S-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${U(Z.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${U(Z.rect[1])}, ${U(Z.rect[1]+9)}, q.z) * (1.0 - smoothstep(${U(Z.rect[3]-9)}, ${U(Z.rect[3])}, q.z)) * (1.0 - smoothstep(${U(Z.z1-9)}, ${U(Z.z1)}, q.y));
            vec3 c = vec3(${U(Q.x)}, ${U(S+22)}, ${U(Q.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},G.customProgramCacheKey=()=>L+"|gloss",G.needsUpdate=!0};return{patch(G){_t.patch(G),G===$&&ht(G)},lamps:Object.values(z),setLamp(G,O,L,U=1){let Z=z[G],Q=.3+.7*U;Object.assign(Z,{on:O,rgb:L,level:Z.power*Q}),Z.opal.emissive.setRGB(...L.map(ft=>ft/255),pe),Z.opal.emissiveIntensity=O?Q:0;let tt=Object.values(z).filter(ft=>ft.on),mt=tt.reduce((ft,Y)=>ft+Y.level,0),Tt=mt?[0,1,2].map(ft=>tt.reduce((Y,qt)=>Y+qt.rgb[ft]*qt.level,0)/mt):[0,0,0];_t.set(mt>0,Tt,mt),Rt.value.setRGB(...Tt.map(ft=>ft/255),pe),vt.value.forEach((ft,Y)=>{let qt=z[Y===1?"jadalnia_1":"jadalnia_2"];ft.w=qt.on?qt.level/qt.power:0})}}}function Gb(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var Im=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function Lm({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=ni({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:d,cyl:p,rod:v,prism:m,paintWalls:g,respond:y,materials:T}=l,[_,E,w]=cn.room,x=h(15789802,{roughness:.3}),S=h(15525852,{roughness:.5}),$=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),A=h(4934736,{roughness:1}),D=new le({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),C=(R,M,at=i)=>{let K=new ve;return K.userData.tap=[R,M],at.add(K),K};g(cn.walls);let P=cn.cabinet,B=_+.8+P.d;{let R=_+.8;d([R,P.y0,B-2,P.y1],P.z0,P.h-1.8,x),d([R,P.y0,B,P.y1],P.h-1.8,P.h,x);let M=[[P.y1,P.y1],...[...P.splits].reverse(),[P.y0,P.y0]];for(let at=0;at<3;at++){let[[K,X],[ct,gt]]=[M[at],M[at+1]],st=.35,ut=P.z0,bt=P.h-2.1,Yt=new be([[-(K-st),bt],[-(X-st),ut],[-(gt+st),ut],[-(ct+st),bt]].map(nt=>new Ft(...nt)));f(new Oe(Yt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,B-1.9,0,0)}for(let at of[R+4,B-6])for(let K of[P.y0+5,(P.y0+P.y1)/2,P.y1-5])d([at-1.2,K-1.2,at+1.2,K+1.2],.3,P.z0,b);d([R+6,cn.tv.y-42,R+15,cn.tv.y+42],P.h,P.h+6,$,1);for(let at of cn.speakers)d(at,.3,41,$,.8)}let V=c(0,_);V.userData.tap=["tv","salon"];let F=cn.tv,H={y0:F.y-F.w/2,y1:F.y+F.w/2,z0:F.z-F.h/2,z1:F.z+F.h/2},I=h(658190,{roughness:.08}),W=new rn({toneMapped:!1});d([_+4,F.y-45,_+8,F.y+45],H.z0+12,H.z1-12,$,0,V),d([_+8,H.y0,_+11,H.y1],H.z0,H.z1,b,.6,V);let rt=f(new Ge(F.w-1.6,F.h-3).rotateY(Math.PI/2),I,_+11.15,F.z+.7,F.y,V);rt.castShadow=!1;let N={margin:78,w:72,h:60},et=F.w+2*N.margin,k=F.h+2*N.margin,j=new ai(new Uint8Array(N.w*N.h*4),N.w,N.h);j.magFilter=j.minFilter=yn,j.colorSpace=pe;let z=f(new Ge(et,k).rotateY(Math.PI/2),new rn({map:j,color:11854047,transparent:!0,blending:as,depthWrite:!1,toneMapped:!1}),_+.95,F.z,F.y,V);z.castShadow=z.receiveShadow=z.visible=!1,z.raycast=()=>{};let it=R=>{let M=j.image.data,at=[0,0,0],K=0;for(let X=0;X<N.h;X++)for(let ct=0;ct<N.w;ct++){let gt=(ct+.5)/N.w*et-N.margin,st=(X+.5)/N.h*k-N.margin,ut=Math.min(F.w,Math.max(0,gt)),bt=Math.min(F.h,Math.max(0,st)),Yt=Math.hypot(gt-ut,st-bt)/N.margin,nt=R(ut/F.w,bt/F.h),yt=Math.max(0,1-Yt)**1.5;if(M.set([nt[0]*yt,nt[1]*yt,nt[2]*yt,255],(X*N.w+ct)*4),!Yt){K++;for(let Mt=0;Mt<3;Mt++)at[Mt]+=nt[Mt]}}return j.needsUpdate=!0,Im([at.map(X=>X/K)])},ot=C("aquarium","salon",a),pt=cn.aquarium,_t=new le({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),vt=new le({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),Rt=Ah(new Ge(1,1).rotateY(Math.PI/2),R=>Math.sin(Math.PI*R)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[R,M,at,K]=pt.rect,X=pt.h,ct=X+pt.tank;d([R,M,at,K],.3,X-.4,x,0,ot),d([R+.5,M+.5,at-.5,K-.5],X,X+5,h(1710877,{roughness:1}),0,ot),d([R+.1,M+.3,R+.7,K-.3],X,ct-.4,$,0,ot);let gt=30,st=13,ut=new Qn(new ga(1,0).scale(2.3,.5,2.3),_t,gt*st),bt=new De,Yt=new oi,nt=new Vi;for(let Ot=0;Ot<gt;Ot++){let Zt=R+3+o()*20,Jt=M+3.5+o()*(K-M-7),Bt=17+o()*13;for(let Pt=0;Pt<st;Pt++){nt.set(o()*.8-.4,o()*6,o()*.8-.4);let Nt=.7+o()*.6;bt.compose(new lt(Zt+o()*2,X+5+Bt*(Pt+1)/st,Jt+o()*2),Yt.setFromEuler(nt),new lt(Nt,Nt,Nt)),ut.setMatrixAt(Ot*st+Pt,bt),ut.setColorAt(Ot*st+Pt,new oe().setHSL(.21+o()*.08,.6,.35+o()*.3))}}ut.castShadow=!1,ut.receiveShadow=!0,ot.add(ut);let yt=d([R,M,at,K],X,ct,D,0,ot);yt.castShadow=!1;for(let Ot of[R,at])for(let Zt of[M,K])d([Ot-.25,Zt-.25,Ot+.25,Zt+.25],X,ct,h(9418676,{roughness:.2}),0,ot);d([R+9,M+1,R+21,K-1],ct+4.4,ct+6.6,$,.5,ot);let Mt=d([R+10,M+2,R+20,K-2],ct+4,ct+4.4,vt,0,ot);Mt.castShadow=!1;for(let Ot of[M+1.5,K-1.5])d([R+9,Ot-.4,R+21,Ot+.4],ct,ct+5,$,0,ot);let Dt=c(0,_);Rt.mesh.scale.set(1,72,100),Rt.mesh.position.set(_+.95,ct+12,(M+K)/2),Dt.add(Rt.mesh)}{let{rod:[R,M],z:at,panels:K}=cn.curtains,X=c(1,E),ct=E+11;v([R,at,ct],[M,at,ct],1.2,b,X);for(let st of[R,M])f(new Ae(2.2,16,12),b,st,at,ct,X);let gt=u(Ve(256,1024,(st,ut,bt)=>{st.fillStyle="#6d6762",st.fillRect(0,0,ut,bt),st.fillStyle="#f0efed",st.fillRect(0,bt*.26,ut,bt*.35);for(let Yt=0;Yt<9;Yt++)for(let nt=0;nt<6;nt++){let yt=(nt+.5)*ut/6,Mt=bt*.283+Yt*bt*.038;st.fillStyle="#4b4844",st.beginPath(),st.arc(yt,Mt,15,0,7),st.fill(),st.fillStyle="rgba(0,0,0,.25)",st.beginPath(),st.arc(yt+10,Mt+7,15,0,7),st.fill(),st.fillStyle="#ffffff",st.beginPath(),st.arc(yt+9,Mt+4,15,0,7),st.fill()}for(let Yt of[.23,.61])st.fillStyle="#17171a",st.fillRect(0,bt*Yt,ut,bt*.033),st.fillStyle="#c9c9cc",st.fillRect(0,bt*(Yt===.23?.228:.643),ut,3)}),{side:Re});for(let[st,ut]of K){let Yt=new Ge(ut-st,at+2,50,1),nt=Yt.attributes.position;for(let yt=0;yt<nt.count;yt++)nt.setZ(yt,Math.sin((nt.getX(yt)/(ut-st)+.5)*5*Math.PI*2)*3.8);Yt.computeVertexNormals(),f(Yt,gt,(st+ut)/2,(at+4)/2+1,ct,X)}}{let{x0:R,x1:M,y0:at,y1:K,d:X}=cn.sofa,ct=K-30,gt=27,st=[22,45];m([[R+2,at+1],[M-1,at+1],[M-1,K-4],[M-X+4,K-4],[M-X+4,at+X-3],[R+2,at+X-3]],7,26,S);for(let[bt,Yt]of[[R+14,at+14],[R+14,at+X-16],[M-X+14,K-16],[M-14,K-16],[M-14,at+14]])d([bt-6,Yt-4,bt+6,Yt+4],.3,7,b);d([R+2,at+gt-4,M-X+1,at+X-1],...st,A,5),d([M-X+1.5,at+gt-4,M-gt+4,at+X-1],...st,A,5);let ut=(at+X+ct)/2;for(let[bt,Yt]of[[at+X-.5,ut-.4],[ut+.4,ct]])d([M-X+2,bt,M-gt+4,Yt],...st,A,5);d([R+2,at,M,at+gt],24,67,A,6),d([M-gt,at+4,M,ct+3],24,67,A,6),d([R+3,at+1,R+78,at+18],60,88,A,6);for(let[bt,Yt]of[[ut-74,ut-.4],[ut+.4,ut+74]])d([M-18,bt,M-1,Yt],60,88,A,6);d([M-15,at+2,M,ut-75],56,74,A,5),d([R+79,at+1,M-4,at+15],56,74,A,5),d([M-X,ct,M-1,K],7,56,S,6),d([M-X+6,ct-2,M-2,K-1],50,64,A,5)}{let R=u(Ve(256,256,st=>{st.fillStyle="#17181c",st.fillRect(0,0,256,256);for(let ut=0;ut<3e3;ut++)st.fillStyle=ut%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",st.fillRect(o()*256,o()*256,2,5)}),{roughness:1});p(cn.rug.r,cn.rug.r,2.4,R,cn.rug.x,.4,cn.rug.y);let{x:M,y:at,w:K,l:X,h:ct}=cn.table;d([M-23,at-32,M+23,at+32],2.9,7,x),d([M-23,at+8,M+23,at+32],7,26,x),d([M-23,at-32,M+23,at+32],26,29,x);for(let st of[-1,1])p(2.2,2.2,ct-30,b,M,29,at+st*21);let gt=d([M-K/2,at-X/2,M+K/2,at+X/2],ct-1,ct,D);gt.castShadow=!1;for(let st of[-1,1])d([M-K/2,at+st*X/2-.2,M+K/2,at+st*X/2+.2],ct-1,ct,h(8368296,{roughness:.2})),d([M+st*K/2-.2,at-X/2,M+st*K/2+.2,at+X/2],ct-1,ct,h(8368296,{roughness:.2}))}let ht={};{let{y:R,z:M,r:at}=cn.clock,K=c(0,w),X=at*2+24,ct=512/X,gt=new le({transparent:!0,depthWrite:!1,roughness:.4,map:Ve(512,512,bt=>{bt.fillStyle="#4a4e55",bt.textAlign="center",bt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((Yt,nt)=>{let yt=nt*Math.PI/6,Mt=Yt.length>2;bt.save(),bt.translate(256+Math.sin(yt)*at*ct,256-Math.cos(yt)*at*ct),(nt===0||nt===6)&&bt.rotate(-Math.PI/2),bt.font=Mt?"700 34px system-ui, sans-serif":`700 ${Yt==="7"?66:52}px Georgia, serif`,bt.fillText(Yt,0,0),bt.restore()})})}),st=f(new Ge(X,X).rotateY(-Math.PI/2),gt,w-1.2,M,R,K);st.castShadow=!1;let ut=f(new Te(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,w-1.6,M,R,K);ut.castShadow=!1;for(let[bt,Yt,nt,yt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let Mt=f(new Ne(.4,Yt+6,nt).translate(0,Yt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),w-yt,M,R,K);Mt.castShadow=!1,ht[bt]=Mt}}{let{y0:R,y1:M,z0:at,z1:K}=cn.ac,X=c(0,w),ct=h(16053232,{roughness:.25});d([w-21,R,w-.6,M],at+3,K,ct,4,X),d([w-16,R+1,w-.6,M-1],at,at+8,ct,3,X),d([w-21.2,R+6,w-18,M-6],at+6.5,at+7.1,h(5593180),0,X),d([w-19,R+7,w-12,M-7],at+1.6,at+2.6,h(14277339),0,X)}let G={};{let R=cn.strip,M=C("lamp","pasek_salon"),at=new le({color:15132392,roughness:.6,emissive:0}),K=ct=>{ct.rotation.y=Math.PI/4,ct.castShadow=!1,ct.userData.keep=ct.userData.solid=!0};K(f(new Ne(2,R.h,1),b,R.x-.7,R.h/2+.3,R.y+.7,M)),K(f(new Ne(2.2,R.h,1.4),at,R.x,R.h/2+.3,R.y,M)),f(new Ne(20,R.h,20),Ri,R.x-7,R.h/2+.3,R.y+7,M).castShadow=!1;let X=(ct,gt,st)=>{let ut=e-6,bt=Ah(new Ge(ct,ut),Yt=>.12/(.12+(Yt*ct/55)**2)*(1-Yt)**1.2,{to:ut/R.h,spread:.075,tint:gt?14210772:11065558,strength:.95});return st(bt.mesh,ct,ut),c(gt?0:1,gt?w:E).add(bt.mesh),bt};G.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:R.power,tape:at,glows:[X(68,0,(ct,gt,st)=>{ct.scale.x=-1,ct.position.set(w-gt/2,st/2,E+.95)}),X(170,1,(ct,gt,st)=>{ct.rotation.y=-Math.PI/2,ct.position.set(w-.95,st/2,E+gt/2)})]}}{let R=C("lamp","pasek_rtv"),M=new le({color:15132392,roughness:.6,emissive:0}),at=P.y1-P.y0,K=f(new Ne(1.2,at-4,.6).rotateX(Math.PI/2),M,B-5,P.z0-.4,(P.y0+P.y1)/2,R);K.castShadow=!1,d([B-6,P.y0,B+20,P.y1],.4,P.z0-.5,Ri,0,R).castShadow=!1;let X=P.d+95,ct=45,gt=Ah(new Ge(X,at+2*ct).rotateX(-Math.PI/2),st=>{let ut=st*X-(P.d-5);return ut<0?.55+.45*Math.exp(-((ut/16)**2)):1/(1+(ut/20)**2)*(1-ut/100)},{from:-ct/at,to:1+ct/at,spread:.07,tint:11775142,strength:1});gt.mesh.position.set(_+.8+X/2,.75,(P.y0+P.y1)/2),R.add(gt.mesh),G.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:cn.under.power,tape:M,glows:[gt]}}let O=cn.lamp,L=new le({color:16184302,roughness:.4,emissive:0});{let R=C("room","salon"),M=[],at=X=>Math.sin(X*Math.PI)*9,K=e-13;M.push(f(new Te(8,8,2.4,36),$,O.x,e-2,O.y,R));for(let X of[-3.5,3.5]){let ct=new li(Array.from({length:13},(gt,st)=>{let ut=st/6-1;return new lt(O.x+ut*48,K,O.y+at(ut)+X)}));M.push(f(new Gn(ct,40,.8,8),b,0,0,0,R),v([O.x+X,K,O.y+X*.8],[O.x+X,e-2,O.y+X*.8],.6,b,R))}for(let X of[-.84,-.28,.28,.84]){let ct=O.x+X*48,gt=O.y+at(X);M.push(d([ct-1.5,gt-6,ct+1.5,gt+6],K-1,K+1,$,0,R),p(1.4,1.4,5,b,ct,K-6,gt,R)),M.push(p(4.4,4.4,17,L,ct,K-23,gt,R),p(5.6,5.6,19,D,ct,K-24.5,gt,R))}for(let X of M)X.castShadow=!1}let U=new ve;U.visible=!1,a.add(U);let Z={};{let R=cn.tree,M=C("lamp","choinka",U),at=h(2639930,{roughness:1,side:Re,flatShading:!0});p(13,10,22,h(9182244,{roughness:.6}),R.x,.4,R.y,M),p(2.5,3,30,h(5915184),R.x,20,R.y,M);let K=9,X=26,ct=Mt=>R.r*Math.max(.05,1-((Mt-X)/(R.h-X))**1.15);for(let Mt=0;Mt<K;Mt++){let Dt=X+(R.h-X)*Mt/K,Ot=ct(Dt),Zt=44,Jt=new ws(Ot,30-Mt*.9,Zt,1,!0),Bt=Jt.attributes.position;for(let Pt=0;Pt<Bt.count;Pt++)if(Bt.getY(Pt)<0){let Nt=Pt%(Zt+1)%Zt,Ut=(Nt%2?.74:1)*(.9+.1*Math.sin(Nt*2.7+Mt));Bt.setXYZ(Pt,Bt.getX(Pt)*Ut,Bt.getY(Pt)+(Nt%2?4:-1.5),Bt.getZ(Pt)*Ut)}Jt.computeVertexNormals(),f(Jt,at,R.x,Dt+12,R.y,M).rotation.y=Mt*1.3}let gt=(Mt,Dt,Ot=.93)=>[R.x+Math.cos(Dt)*ct(Mt)*Ot,Mt,R.y+Math.sin(Dt)*ct(Mt)*Ot],st=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let Mt=0;Mt<34;Mt++){let Dt=X+6+(R.h-X-24)*Mt/34,[Ot,Zt,Jt]=gt(Dt,Mt*2.4);f(new Ae(3,14,10),st[Mt%2],Ot,Zt,Jt,M)}for(let[Mt,Dt,Ot,Zt]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let Jt=Array.from({length:90},(Bt,Pt)=>new lt(...gt(X+8+(R.h-X-20)*Pt/89,Dt+Pt/89*Mt*6.283,.95)));f(new Gn(new li(Jt),260,Ot,6),Zt,0,0,0,M)}let ut=130,bt=[3101439,15266047].map(Mt=>{let Dt=new Qn(new Ae(1.25,8,6),new rn({color:Mt,toneMapped:!1}),ut/2);return Dt.visible=!1,M.add(Dt),Dt}),Yt=new De;for(let Mt=0;Mt<ut;Mt++)bt[Mt%2].setMatrixAt(Mt>>1,Yt.makeTranslation(...gt(X+4+(R.h-X-12)*Mt/ut,Mt*2.39996,.99)));p(.2,1.6,12,st[1],R.x,R.h,R.y,M);let nt=Ve(32,32,Mt=>{let Dt=Mt.createRadialGradient(16,16,0,16,16,16);Dt.addColorStop(0,"rgba(255,255,255,.85)"),Dt.addColorStop(.3,"rgba(255,255,255,.3)"),Dt.addColorStop(1,"rgba(255,255,255,0)"),Mt.fillStyle=Dt,Mt.fillRect(0,0,32,32)}),yt=[4877567,13622527].map((Mt,Dt)=>{let Ot=Array.from({length:ut/2},(Bt,Pt)=>Pt*2+Dt).flatMap(Bt=>gt(X+4+(R.h-X-12)*Bt/ut,Bt*2.39996,1.03)),Zt=new ze;Zt.setAttribute("position",new de(Ot,3));let Jt=new fr(Zt,new ks({map:nt,color:Mt,size:24,transparent:!0,depthWrite:!1,blending:as,toneMapped:!1}));return Jt.visible=!1,Jt.raycast=()=>{},M.add(Jt),Jt});Z.choinka=Mt=>{[...bt,...yt].forEach(Dt=>{Dt.visible=Mt}),Vt("choinka",Mt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let R=C("lamp","domki",U),M=h(15987697,{roughness:.9}),at=new le({color:8018490,emissive:16754240,emissiveIntensity:0}),K=(Pt,Nt,Ut,jt,Qt,ee)=>{let $e=P.h+3;d([Pt-jt/2,Nt-Ut/2,Pt+jt/2,Nt+Ut/2],$e,$e+Qt,ee,0,R);let In=new be([[-Ut/2-1,0],[Ut/2+1,0],[0,Ut*.55]].map(Ci=>new Ft(...Ci)));f(new Oe(In,{depth:jt+2,bevelEnabled:!1}).rotateY(Math.PI/2),M,Pt-jt/2-1,$e+Qt,Nt,R);for(let Ci of Ut>8?[-.25,.25]:[0]){let di=d([Pt+jt/2,Nt+Ci*Ut-1,Pt+jt/2+.3,Nt+Ci*Ut+1],$e+Qt*.3,$e+Qt*.75,at,0,R);di.castShadow=!1}},X=_+25,ct=h(11028538),gt=h(14203274);for(let Pt of[P.y1-36,P.y0+18])d([X-10,Pt-12,X+10,Pt+12],P.h,P.h+3,M,1.2,R);K(X-1,P.y1-36,15,11,8,ct),K(X-4,P.y0+12,9,8,7,gt),K(X+1,P.y0+21,8,8,6,ct),p(.3,2,12,ct,X-4,P.h+3,P.y0+20,R);for(let[Pt,Nt]of[[X+6,P.y1-27],[X-5,P.y1-46],[X+6,P.y0+9]])p(.1,2.6,9,h(3955272),Pt,P.h+3,Nt,R);Z.domki=Pt=>{at.emissiveIntensity=Pt?1.4:0,Vt("domki",Pt&&[[1,.42,.1],[1,.42,.1]])};let st=h(12098140,{roughness:.45,metalness:.35}),ut=h(15326388,{roughness:.5}),bt=h(14605014,{roughness:1}),Yt=h(4874568,{roughness:1}),nt=new be(Array.from({length:72},(Pt,Nt)=>{let Ut=Nt/72*Math.PI*2,jt=Nt%6===0&&Math.abs(Math.cos(Ut))<.9?.6:1;return new Ft(Math.cos(Ut)*19*jt,Math.sin(Ut)*10.5*jt)}));f(new Oe(nt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),st,X+5,P.h+.1,187,U);for(let[Pt,Nt]of[[210,1],[163,-1]]){f(new Ae(1,20,16).scale(4.6,5.6,5),bt,X,P.h+5.4,Pt,U),f(new Ae(1.1,12,10),h(14855574),X+4.6,P.h+8.4,Pt,U);for(let Qt of[-3,3])f(new Ae(1.9,14,12),M,X+6,P.h+1.9,Pt+Qt,U);let Ut=new ws(4.9,20,20,8,!0),jt=Ut.attributes.position;for(let Qt=0;Qt<jt.count;Qt++){let ee=(jt.getY(Qt)+10)/20;jt.setZ(Qt,jt.getZ(Qt)+Nt*ee*ee*1.6)}Ut.computeVertexNormals(),f(Ut,M,X,P.h+18.5,Pt,U)}for(let[Pt,Nt,Ut]of[[195.5,9,9.5],[177,8.5,9]]){let jt=X+4,Qt=P.h+.4;d([jt-Nt/2,Pt-Nt/2,jt+Nt/2,Pt+Nt/2],Qt,Qt+Ut,st,.4,U),d([jt-Nt/2-.15,Pt-.8,jt+Nt/2+.15,Pt+.8],Qt,Qt+Ut+.15,ut,0,U),d([jt-.8,Pt-Nt/2-.15,jt+.8,Pt+Nt/2+.15],Qt,Qt+Ut+.15,ut,0,U);for(let ee of[-1,1])f(new ln(1.5,.4,8,18).rotateX(ee*.7),ut,jt,Qt+Ut+1.4,Pt+ee*1.4,U).rotation.y=Math.PI/2;for(let ee=0;ee<9;ee++)f(new ws(.9,8,6).translate(0,4,0),Yt,jt-3,Qt+Ut-.5,Pt,U).rotation.set((ee-4)*.36,0,.25+ee%3*.2)}for(let[Pt,Nt,Ut,jt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let Qt=h(Ut,{roughness:1});for(let ee of[-4,4])p(1.6,1.8,44,h(jt),Pt+ee,.4,Nt,U);f(new Ae(1,18,14).scale(9,13,8),h(6974064),Pt,54,Nt,U),f(new Ae(6.5,16,12),M,Pt,66,Nt+3,U),p(.6,7.5,46,Qt,Pt,70,Nt,U)}let yt=h(11102015,{roughness:1}),Mt=h(14997702,{roughness:1}),Dt=h(10194822,{roughness:1}),Ot=h(6175270,{roughness:1}),Zt=h(1513242,{roughness:.4}),Jt=(Pt,Nt,Ut,jt,Qt,[ee,$e,In]=[1,1,1])=>f(new Ae(Pt,20,14).scale(ee,$e,In),Nt,Ut,jt,Qt,U);cn.moose.forEach(([Pt,Nt],Ut)=>{let jt=62-Ut*5,Qt=Ut?1:-1;for(let ee of[-3.4,3.4])v([Pt+ee,2,Nt],[Pt+ee,jt,Nt],1.3,yt,U),Jt(2.6,Zt,Pt+ee,2.2,Nt+1.4,[1,.8,1.5]);Jt(8,Ut?Mt:yt,Pt,jt+3,Nt,[1,.7,.85]);for(let ee=0;ee<4;ee++)Jt(8.6-ee*.7,Mt,Pt,jt+7+ee*4.6,Nt,[1,.42,.85]);for(let ee of[-1,1])v([Pt+ee*7,jt+20,Nt],[Pt+ee*11.5,jt+8,Nt+3],2.4,Mt,U),Jt(2.4,yt,Pt+ee*11.8,jt+6.4,Nt+3.2);for(let ee of[0,1,2])Jt(.8,Zt,Pt,jt+8.4+ee*4.6,Nt+7.2-ee*.5);Jt(6,yt,Pt,jt+28,Nt+1,[.95,1.1,.95]),Jt(5.4,yt,Pt,jt+25,Nt+6,[1.15,.8,1]);for(let ee of[-1,1])Jt(1.4,M,Pt+ee*2.3,jt+31,Nt+5.8),Jt(.7,Zt,Pt+ee*2.3,jt+31,Nt+7),v([Pt+ee*5,jt+31,Nt],[Pt+ee*11,jt+35,Nt],1,Ot,U),v([Pt+ee*8.5,jt+33.4,Nt],[Pt+ee*9.4,jt+39,Nt],.9,Ot,U);for(let ee=0;ee<7;ee++)p(5.2-ee*.68,5.6-ee*.68,3.4,ee%2?Dt:Mt,Pt+Qt*ee*ee*.16,jt+32.5+ee*3.2,Nt,U);Jt(2.7,Mt,Pt+Qt*7.5,jt+56,Nt)});{let{x:Pt,y:Nt,w:Ut,h:jt}=cn.gift,Qt=h(11866655,{roughness:.45}),ee=Ut/2;d([Pt-ee,Nt-ee,Pt+ee,Nt+ee],.4,jt,M,.3,U),d([Pt-1.4,Nt-ee-.2,Pt+1.4,Nt+ee+.2],.5,jt+.25,Qt,0,U),d([Pt-ee-.2,Nt-1.4,Pt+ee+.2,Nt+1.4],.5,jt+.25,Qt,0,U);for(let $e of[-1,1])f(new ln(3,1,8,20).scale(1.3,.8,1.4),Qt,Pt+$e*4,jt+2.4,Nt,U).rotation.z=$e*.35}{let{x:Pt,y:Nt,r:Ut}=cn.bauble,jt=h(12753466,{roughness:.3,metalness:.5}),Qt=h(12728870,{roughness:.8}),ee=h(10246708,{roughness:.8}),$e=h(15124900,{roughness:.8}),In=Jt(Ut,new le({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Pt,Ut+.6,Nt);In.castShadow=!1;let Ci=f(new Ae(Ut,40,28),new mi({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Pt,Ut+.6,Nt,U);Ci.castShadow=!1,p(5.4,5.8,7,jt,Pt,Ut*2-.6,Nt,U),f(new ln(2.4,.5,8,20),jt,Pt,Ut*2+8,Nt,U),p(12,13,1.6,M,Pt,2.6,Nt,U),Jt(8.6,Qt,Pt,14,Nt,[1,1.25,.9]),Jt(7.2,ee,Pt,29,Nt,[1,1.2,.95]),Jt(4.6,$e,Pt,26.4,Nt+4.4,[1.1,.9,.8]),Jt(2,Qt,Pt,28.6,Nt+8),Jt(2.6,$e,Pt,33.6,Nt+5,[.8,1.5,.7]);for(let di of[-1,1])Jt(.9,Zt,Pt+di*2.8,31.6,Nt+6.1),Jt(2.4,ee,Pt+di*7.4,34.5,Nt,[1.3,.7,.5]),v([Pt+di*3,36,Nt],[Pt+di*6,43,Nt],.8,Ot,U),v([Pt+di*4.6,39.6,Nt],[Pt+di*8,41,Nt],.7,Ot,U);Jt(3,h(5012026,{roughness:.9}),Pt,13,Nt+7,[1.3,.6,.5])}let Bt=c(1,E);U.add(Bt);for(let[Pt,Nt,Ut]of[[1022,178,15921646],[1150,182,11739180]]){let jt=new be(Array.from({length:14},(Qt,ee)=>{let $e=ee*Math.PI/7,In=ee%2?9:27;return new Ft(Math.sin($e)*In,Math.cos($e)*In)}));f(new Oe(jt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(Ut,{roughness:.9,flatShading:!0}),Pt,Nt,E+20,Bt),v([Pt,Nt+24,E+20.5],[Pt,228,E+20.5],.2,M,Bt)}}let Q=Pm({root:i,kit:l,season:U,wallHeight:e}),tt=Rm({root:i,kit:l,season:U,wallHeight:e}),mt=cn.tree,Tt=cn.strip,ft=R=>(R+.5)/4,Y={pasek_salon:[0,1,2,3].map(R=>({at:[Tt.x-14,Tt.y+14,Tt.h*ft(R)],reach:60})),pasek_rtv:[0,1,2,3].map(R=>({at:[B+4,P.y1-(P.y1-P.y0)*ft(R),7],reach:45})),choinka:[45,90,135].map(R=>({at:[mt.x,mt.y,R],reach:75})),domki:[P.y1-36,P.y0+18].map(R=>({at:[_+38,R,P.h+9],reach:22}))},qt=Sm(i,Object.values(Y).flat(),_-1);for(let R of new Set([...T(),...s]))qt.patch(R),Q.patch(R),tt.patch(R);function Vt(R,M){let at=Object.keys(Y),K=at.slice(0,at.indexOf(R)).reduce((X,ct)=>X+Y[ct].length,0);qt.set(K,Y[R].map((X,ct)=>M?M[ct]:[0,0,0]))}let Xt={bulb:Vn(i,O.x,O.z,O.y),on:!1,rgb:[255,255,255],power:0},kt={on:!1,rgb:[255,255,255],power:0},ie=()=>{let R=[Xt,...Object.values(G),kt,...[...Q.lamps,...tt.lamps].map(M=>({...M,power:M.level*8}))];y(Xt.on?n.eye("salon",Xt.power*O.adapt):1,Fi(R,.004),s)},Kt=(R,M)=>{let at=G[R];at.on=!!M,Vt(R,M&&Ef(M,4,0,1,.14).map(K=>K.map(X=>X*.9)));for(let K of at.glows)K.show(M);if(M){let{rgb:K,level:X}=Im(M);Object.assign(at,{rgb:K,power:at.full*X}),at.tape.emissive.setRGB(...K.map(ct=>ct/255),pe),at.tape.emissiveIntensity=X}else at.tape.emissiveIntensity=0;ie()},he;return{refreshShadows:Xt.bulb.refresh,adapt:ie,setCeiling(R,M,at=1){Object.assign(Xt,{on:R,rgb:M,power:O.power*(.3+.7*at)}),Xt.bulb.set(R,M,Xt.power),L.emissive.setRGB(...M.map(K=>K/255),pe),L.emissiveIntensity=R?.4+.6*at:0,ie()},setLamp(R,M,at,K=1){Cm.includes(R)?(Q.setLamp(R,M,at,K),ie()):Am.includes(R)?(tt.setLamp(R,M,at,K),ie()):Z[R]?Z[R](M):Kt(R,M?Array(24).fill((at??[255,255,255]).map(X=>X*(.35+.65*K))):null)},setLeds(R,M){Kt(R,M)},setTv(R,M){let at=JSON.stringify([R,M]);if(at===he)return;he=at,W.map?.dispose();let K=R===null?null:wm(R);if(K){let X=new Dn(K);X.colorSpace=pe,X.anisotropy=8,W.map||(W.needsUpdate=!0),W.map=X}if(rt.material=K?W:I,kt.on=z.visible=!!(K&&M),kt.on){let X=document.createElement("canvas");X.width=16,X.height=9,X.getContext("2d").drawImage(K,0,0,16,9);let ct=document.createElement("canvas");ct.width=96,ct.height=54;let gt=ct.getContext("2d");gt.drawImage(X,0,0,96,54);let st=gt.getImageData(0,0,96,54).data,ut=Array.isArray(M)&&M,{rgb:bt,level:Yt}=it((nt,yt)=>{if(ut)return ut;let Mt=(Math.min(53,Math.floor((1-yt)*54))*96+Math.min(95,Math.floor(nt*96)))*4,Dt=[st[Mt],st[Mt+1],st[Mt+2]];return Dt.map(Ot=>Ot*Math.min(2.2,200/Math.max(80,...Dt)))});Object.assign(kt,{rgb:bt,power:5*Yt})}ie()},setAquarium(R,M=1){let at=R?.35+.65*M:0;vt.emissiveIntensity=at,_t.emissiveIntensity=.7*at,Rt.show(R?Array(8).fill([190,235,240].map(K=>K*at)):null)},setSeason(R){return U.visible===R?!1:(U.visible=R,Xt.bulb.refresh(),!0)},setTime(R,M){let at=R%12+M/60;ht.m.rotation.x=M*Math.PI/30,ht.h.rotation.x=at*Math.PI/6}}}var Dm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),Nm=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Va=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null},Um=(i=400,t=40)=>{let e=null;return(n,s,r)=>{let o=!!e&&n!==void 0&&r-e[2]<=i&&Math.hypot(n-e[0],s-e[1])<=t;return e=o||n===void 0?null:[n,s,r],o}};var Om=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],Vb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],Wb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Af={w:8,d:21.8,h:22.1};function Fm(i,t){let e=new le({color:3554624,roughness:.55}),n=a=>new Ts(a.map(c=>new Ft(...c))).getPoints(28),s=(a,c)=>new Oe(new be([...a,...c]),{depth:Af.w,bevelEnabled:!1}).translate(0,0,-Af.w/2),r=s([new Ft(0,0),...n(Om)],n(Wb)),o=s(n(Om),n(Vb).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of Zi){l[a]??=new le({color:15330542,roughness:.35,emissive:0});let d=new ve;d.position.set(c,f-Af.h,h),d.rotation.y=-u*Math.PI/2,d.userData.tap=["outdoor",a];for(let[p,v]of[[r,e],[o,l[a]]]){let m=new He(p,v);m.castShadow=m.receiveShadow=!0,d.add(m)}i.add(d)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let d=new oe().setRGB(...h.map(v=>v/255),pe),p=c?.4+.6*u:0;f.emissive.copy(d),f.emissiveIntensity=p,Zi.forEach((v,m)=>{v.id===a&&t.uniforms.uSconceCol.value[m].copy(d).multiplyScalar(p*70)})}}}var Js=i=>i*Math.PI/180,Rh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function zm(i,t,e=0){let n=Js(i-e),s=Js(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var Xb={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},qb=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function km(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:Xb[i.state]??1,wet:qb.includes(i.state)}}function Hm(i,{clouds:t=0,wet:e=!1}={}){let n=Rh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Rh(-.6,7,i)*(1-Rh(.3,.95,t)),warm:1-Rh(1,22,i),clouds:t}}var ii=8,Qs=16,Cn=Math.ceil((Ce.w+2*Qs)/ii),ji=Math.ceil((Ce.d+2*Qs)/ii),Yb=380,Rf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,$b=Sr.map(i=>Mr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??Ks.id),Zb=0,Gm=1,Ch=2,Vm=3,Wm=4,jb=(()=>{let i=new Uint8Array(Cn*ji),t=new Uint8Array(Cn*ji),e=new Uint8Array(Cn*ji);for(let n=0;n<ji;n++)for(let s=0;s<Cn;s++){let r=(s+.5)*ii-Qs,o=(n+.5)*ii-Qs,l=s+Cn*n,a=(u,f)=>u<0||f<0||u>Ce.w||f>Ce.d||u>Tn.x0&&u<Tn.x1&&f>Tn.y;if(a(r,o)){i[l]=Ch;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=Sr.findIndex(u=>Rf(u,r,o)),h=qn.findIndex(u=>Rf(u.rect,r,o));c>=0?(i[l]=Wm,t[l]=c):h>=0?(i[l]=Vm,t[l]=h):i[l]=vh.some(u=>Rf(u,r,o))?Zb:Gm}return{kind:i,ref:t,skin:e}})(),Bm=null;function Xm(i={},t={}){let{kind:e,ref:n,skin:s}=jb,r=Cn*ji,o=Bm??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(ii/Yb)**2;for(let p=0;p<r;p++)if(e[p]===Gm)l[p]=1;else if(e[p]===Vm){let v=qn[n[p]];l[p]=1,a[p]=.5*(1-(i[v.id]??0))*(v.z1-v.z0)/230}else if(e[p]===Wm){let v=$b[n[p]],m=t[v]??0;l[p]=m,v==="wejsciowe"&&(a[p]=.5*m)}let h=[];for(let p=0;p<r;p++)l[p]>0&&h.push(p);for(let p=0;p<500;p++){let v=0;for(let m of h){let g=l[m],y=Math.min(g,l[m-1]),T=Math.min(g,l[m+1]),_=Math.min(g,l[m-Cn]),E=Math.min(g,l[m+Cn]),w=a[m]+y*o[m-1]+T*o[m+1]+_*o[m-Cn]+E*o[m+Cn],x=a[m]+c+y+T+_+E,S=1.965*(w/x-o[m]);o[m]+=S,S>v?v=S:-S>v&&(v=-S)}if(v<2e-5)break}for(let p=0;p<r;p++)l[p]||(o[p]=0);Bm=o;let u=new Float32Array(r),f=new Float32Array(r),d=new Uint8Array(r);for(let p=0;p<r;p++)(e[p]===Ch||s[p])&&(f[p]=1),l[p]>0&&(u[p]=Math.min(1,Math.max(0,o[p])**.75*1.12),d[p]=1),e[p]===Ch&&(u[p]=1);for(let p=0;p<4;p++){let v=[];for(let m=1;m<ji-1;m++)for(let g=1;g<Cn-1;g++){let y=g+Cn*m;if(d[y]||e[y]===Ch)continue;let T=[y-1,y+1,y-Cn,y+Cn].filter(_=>d[_]);T.length&&v.push([y,T.reduce((_,E)=>_+u[E],0)/T.length])}for(let[m,g]of v)u[m]=g,d[m]=1}return{level:u,open:f}}function qm({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+ii;l<s-ii;l+=ii)for(let a=t+ii;a<n-ii;a+=ii)r+=i[Math.floor((a+Qs)/ii)+Cn*Math.floor((l+Qs)/ii)],o++;return r/o}function Ym(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=Js(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=Js(r+l-.00569),c=Js(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=Js((280.46061837+360.98564736629*n+e)%360)-u,d=Js(t),p=Math.asin(Math.sin(d)*Math.sin(h)+Math.cos(d)*Math.cos(h)*Math.cos(f))/Math.PI*180,v=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(d)-Math.cos(h)*Math.cos(f)*Math.sin(d))/Math.PI*180,m=p>-1?1.02/Math.tan(Js(p+10.3/(p+5.11)))/60:0;return{azimuth:(v+360)%360,elevation:p+m}}function $m(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Cn*ji*4),n=new ai(e,Cn,ji);n.magFilter=n.minFilter=yn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new oe},uDark:{value:new oe},uDayOut:{value:new oe}},r=f=>f.toFixed(1),o=new WeakSet,l=Pe.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(Qs)}) / vec2(${r(Cn*ii)}, ${r(ji*ii)})).rg;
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
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>p+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(d=>{for(let p of[d.material].flat())p&&u(p)})},fill({level:f,open:d}){for(let p=0;p<Cn*ji;p++)e[p*4]=f[p]*255,e[p*4+1]=d[p]*255,e[p*4+3]=255;n.needsUpdate=!0}}}function Zm(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Ve(2048,s*96,(d,p,v)=>{let m=v/s;for(let g=0;g<s;g++){d.save(),d.beginPath(),d.rect(0,g*m,p,m),d.clip(),d.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],d.fillRect(0,g*m,p,m);for(let y=0;y<90;y++){let T=n()*p,_=(g+n())*m,E=p*(.08+n()*.3),w=n()*10-5;d.globalAlpha=.12+n()*.3,d.strokeStyle=n()<.62?"#4d3427":"#b18c70",d.lineWidth=.8+n()*(y%9?1.6:5),d.beginPath(),d.moveTo(T,_),d.bezierCurveTo(T+E*.3,_+w,T+E*.7,_-w,T+E,_),d.stroke()}d.restore()}});r.wrapS=wn;let o=t.apply(new le({map:r,roughness:.75})),[l,a]=ka.x,c=(d,p,v,m,g,y,T=.4)=>{let _=m-d,E=g-p,w=y-v,x=new ds(_,w,E,3,T),{position:S,uv:$}=x.attributes,b=Math.floor(n()*s),A=n(),D=_>E,C=Math.max(D?E:_,w);for(let P=0;P<S.count;P++){let B=D?S.getX(P):S.getZ(P),V=(Math.max(D?E:_,w)===w?S.getY(P):D?S.getZ(P):S.getX(P))/C+.5;$.setXY(P,B/330+A,(b+.04+V*.92)/s)}i(x,o).position.set((d+m)/2,(v+y)/2,(p+g)/2)};for(let[d,p,v,m,g]of ka.levels){let y=(p-d)/g;for(let _=0;_<g;_++){let E=_===g-1;c(l,d+_*y+.25,v-(E?3.4:2.4),a,d+(_+1)*y-.25+(E?1.2:0),v,E?1.6:.4)}c(l,p-2,m,a,p-.4,v-3);let T=Math.max(d,Ce.d);for(let _ of[l-.6,a-1])c(_,T,m,_+1.6,p-.4,v-2.6)}let h=Tn.y,u=ka.levels[0][2],f=u+ka.skirting;for(let[d,p]of[[l,698],[798.5,a]])c(d,h,u,p,h+1.8,f);c(l,h+1.8,u,l+1.8,Ce.d,f),c(a-1.8,h+1.8,u,a,Ce.d,f)}function jm(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=Xn.x,l=o-r,a=Ve(1024,s*256,(m,g)=>{for(let y=0;y<s;y++){let T=y*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][y],m.fillRect(0,T,g,256);for(let _=0;_<260;_++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,T+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let _=0;_<17;_++){let E=T+11+_*6.3;m.fillStyle="#4a2a21",m.fillRect(0,E,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,E+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,T,g,10),m.fillRect(0,T+118,g,12)}});a.wrapS=wn,a.anisotropy=16;let c=t.apply(new le({map:a,roughness:.8})),h=t.apply(new le({color:1907224,roughness:1})),u=[],f=(m,g,y,T,_,E,w=.3)=>{let x=T-m,S=_-g,$=E-y,b=new ds(x,$,S,2,w),{position:A,normal:D,uv:C}=b.attributes,P=Math.floor(n()*s),B=n();for(let V=0;V<A.count;V++){let F=S>5&&x>5,I=(F?D.getY(V)>.9:Math.abs(D.getY(V))<.5)?.02+(F?A.getZ(V)/S+.5:A.getY(V)/$+.5)*.46:.6+(A.getY(V)/$+.5)*.3;C.setXY(V,(x>S?A.getX(V):A.getZ(V))/200+B,1-(P+I)/s)}u.push(b.translate((m+T)/2,(y+E)/2,(g+_)/2))};Sf.forEach(([m,g])=>f(r,m,Xn.top-Xn.thick,o,g,Xn.top));let d=Sf.at(-1)[0],p=Xn.gap,v=Xn.thick;f(r-p-v,d-p-v,js,o+p+v,d-p,Xn.top);for(let m of[r-p-v,o+p])f(m,d-p,js,m+v,-.2,Xn.top);i(ps(u),c),i(new Ne(l+2*p,1,p-d),h).position.set((r+o)/2,Xn.top-v-3,(d-p)/2)}function Km(i,t){let e=[...i,...t],n=(p,v)=>[...new Set(e.flatMap(m=>[m[p],m[v]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(p,v,m)=>p<0||v<0||m<0||p>=l||v>=a||m>=c?null:h[p+l*(v+a*m)],f=(p,v)=>{let m=s.indexOf(p.x0),g=s.indexOf(p.x1),y=r.indexOf(p.y0),T=r.indexOf(p.y1),_=o.indexOf(p.z0),E=o.indexOf(p.z1);for(let w=_;w<E;w++)for(let x=y;x<T;x++)for(let S=m;S<g;S++)h[S+l*(x+a*w)]=v};i.forEach(p=>f(p,p.tag)),t.forEach(p=>f(p,null));let d=[];for(let p=0;p<c;p++)for(let v=0;v<a;v++)for(let m=0;m<l;m++){let g=u(m,v,p);if(g===null)continue;let[y,T,_,E,w,x]=[s[m],s[m+1],r[v],r[v+1],o[p],o[p+1]],S=($,b)=>{u(m+$[0],v+$[1],p+$[2])===null&&d.push({tag:g,dir:$,pts:b})};S([1,0,0],[[T,_,w],[T,E,w],[T,E,x],[T,_,x]]),S([-1,0,0],[[y,E,w],[y,_,w],[y,_,x],[y,E,x]]),S([0,1,0],[[T,E,w],[y,E,w],[y,E,x],[T,E,x]]),S([0,-1,0],[[y,_,w],[T,_,w],[T,_,x],[y,_,x]]),S([0,0,1],[[y,_,x],[T,_,x],[T,E,x],[y,E,x]]),S([0,0,-1],[[y,E,w],[T,E,w],[T,_,w],[y,_,w]])}return d}var Wa=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Cf(i){let t=[[0,0,1316,862],[0,862,383.5,Ce.d],[383.5,862,932.5,894],[932.5,862,1316,Ce.d]],e=[...am.map(([s,r,o,l,a])=>Wa([s,r,o,l],js,a,"deck")),...t.map(s=>Wa(s,js,0,"wall")),...vh.map(s=>Wa(s,0,i,"wall"))],n=[...Sr.map(s=>Wa(s,0,gn,null)),...qn.map(s=>Wa(s.rect,s.z0,s.z1,null))];return Km(e,n)}var{over:Bn,soffit:ui}=hi,$n=Ce.w,zn=Ce.d,Ao=[...wr,...lm],Ph=Ao.length,Jm=([i,t,e])=>new oe().setRGB(i/255,t/255,e/255,pe);function Qm(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:Ao.map(n=>new lt(n.x,ui,n.y))},uLampCol:{value:Ao.map(()=>new oe(0,0,0))},uIcicles:{value:0},uSconcePos:{value:Zi.map(n=>new lt(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:Zi.map(()=>new oe(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Ph}]; uniform vec3 uLampCol[${Ph}];
          uniform vec3 uSconcePos[${Zi.length}]; uniform vec3 uSconceCol[${Zi.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(Tn.x0-1).toFixed(1)} && vPlan.x < ${(Tn.x1+1).toFixed(1)} && vPlan.z > ${(Tn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${($n-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(zn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${ui.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Ph}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(ui-173).toFixed(1)}, ${(ui-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${ui.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${Zi.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function t0({wash:i,oak:t,wallHeight:e}){let n=new ve,s=(H,I,W=!0)=>{let rt=new He(H,I);return rt.castShadow=rt.receiveShadow=W,n.add(rt),rt},r=(H,I,W)=>{let rt=document.createElement("canvas");rt.width=H,rt.height=I,W(rt.getContext("2d"));let N=new Dn(rt);return N.colorSpace=pe,N.wrapS=N.wrapT=wn,N.anisotropy=16,N},o=new le({color:3488320,roughness:.6}),l=Math.max(hi.fascia,e-25),a=Math.tan(Rn.degToRad(hi.pitch)),c=Bn+6,h=zn/2+c,u=l-6*a+1,f=u+h*a,d=[-c,u,-c],p=[$n+c,u,-c],v=[$n+c,u,zn+c],m=[-c,u,zn+c],g=[-c+h,f,zn/2],y=[$n+c-h,f,zn/2];{let H=r(512,512,_t=>{let vt=11,Rt=()=>(vt=vt*16807%2147483647)/2147483647;for(let ht=0;ht<4;ht++)for(let G=0;G<4;G++){let O=G*128,L=ht*128,U=(Rt()-.5)*7,Z=_t.createLinearGradient(O,0,O+128,0);for(let[tt,mt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])Z.addColorStop(tt,`rgb(${mt+U},${mt+4+U},${mt+10+U})`);_t.fillStyle=Z,_t.fillRect(O,L,128,128);let Q=_t.createLinearGradient(0,L,0,L+128);Q.addColorStop(0,"rgba(0,0,0,.55)"),Q.addColorStop(.16,"rgba(0,0,0,.08)"),Q.addColorStop(.85,"rgba(255,255,255,.03)"),Q.addColorStop(1,"rgba(255,255,255,.14)"),_t.fillStyle=Q,_t.fillRect(O,L,128,128)}}),I=[],W=[],rt=Math.cos(Rn.degToRad(hi.pitch)),N=(_t,vt,Rt)=>{for(let ht=1;ht<_t.length-1;ht++)for(let G of[_t[0],_t[ht],_t[ht+1]])I.push(...G),W.push(vt(G)/120,Rt(G)/rt/140)};N([m,v,y,g],_t=>_t[0],_t=>zn+c-_t[2]),N([p,d,g,y],_t=>_t[0],_t=>_t[2]+c),N([d,m,g],_t=>_t[2],_t=>_t[0]+c),N([v,p,y],_t=>_t[2],_t=>$n+c-_t[0]);let et=new ze;et.setAttribute("position",new de(I,3)),et.setAttribute("uv",new de(W,2)),et.computeVertexNormals(),s(et,new le({map:H,roughness:.6,side:Re,shadowSide:Re}));for(let[_t,vt]of[[g,y],[d,g],[m,g],[p,y],[v,y]]){let Rt=new lt(..._t),ht=new lt(...vt),G=Rt.distanceTo(ht),O=s(new dr(8,G,4,12),o);O.position.copy(Rt).add(ht).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new lt(0,1,0),ht.sub(Rt).normalize())}let[k,j,z,it]=hi.chimney,ot=Math.max(hi.chimneyTop,f+15),pt=(_t,vt,Rt,ht)=>s(new Ne(z-k+_t,vt,it-j+_t),ht).position.set((k+z)/2,Rt,(j+it)/2);pt(0,200,ot-106,o),pt(8,6,ot-3,o)}let T=(H,I)=>{let W=new H;return W.moveTo(-I,-I),W.lineTo($n+I,-I),W.lineTo($n+I,zn+I),W.lineTo(-I,zn+I),W.closePath(),W};{let H=T(be,Bn+2);H.holes.push(T(Sn,Bn-.5)),s(new Oe(H,{depth:l-ui+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let H=r(500,512,N=>{for(let et=0;et<5;et++)N.drawImage(t,et*37,0,100,256,et*100,0,100,512),N.fillStyle="rgba(60,32,8,.75)",N.fillRect(et*100,0,5,512),N.fillStyle="rgba(255,225,170,.25)",N.fillRect(et*100+5,0,3,512)}),I=new le({map:H,roughness:.6}),W=(N,et)=>{let k=new Ui(new be(N.map(it=>new Ft(...it)))).rotateX(Math.PI/2),j=k.attributes.position,z=k.attributes.uv;for(let it=0;it<j.count;it++){let ot=j.getX(it),pt=j.getZ(it);z.setXY(it,(et?pt:ot)/50,(et?ot:pt)/200)}s(k,I).position.y=ui};W([[-Bn,-Bn],[$n+Bn,-Bn],[$n,0],[0,0]],!0),W([[0,zn],[Tn.x0,zn],[Tn.x0,Tn.y],[Tn.x1,Tn.y],[Tn.x1,zn],[$n,zn],[$n+Bn,zn+Bn],[-Bn,zn+Bn]],!0),W([[-Bn,-Bn],[0,0],[0,zn],[-Bn,zn+Bn]],!1),W([[$n,0],[$n+Bn,-Bn],[$n+Bn,zn+Bn],[$n,zn]],!1),s(new Ge($n-8,Tn.y-8).rotateX(Math.PI/2),new le({color:16052974,roughness:1}),!1).position.set($n/2,e-1.5,Tn.y/2)}let _=new oe(10131600),E=new Qn(new Te(1,1,1,20),new rn,Ph),w=new Qn(new Te(6,6,1,24),o,wr.length),x=new De;Ao.forEach((H,I)=>{let W=I<wr.length?4.4:2.4;E.setMatrixAt(I,x.makeScale(W,1.6,W).setPosition(H.x,ui-.6,H.y)),E.setColorAt(I,_),I<wr.length&&w.setMatrixAt(I,x.makeTranslation(H.x,ui-.4,H.y))}),E.frustumCulled=w.frustumCulled=!1,n.add(E,w);let S=r(64,64,H=>{let I=H.createRadialGradient(32,32,0,32,32,32);I.addColorStop(0,"rgba(255,255,255,1)"),I.addColorStop(.18,"rgba(255,255,255,.75)"),I.addColorStop(.45,"rgba(255,255,255,.16)"),I.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=I,H.fillRect(0,0,64,64)}),$=1/Math.tan(Rn.degToRad(12)),b=(H,I,W)=>{let rt=new ze().setAttribute("position",new de(H.flat(),3));W&&rt.setAttribute("color",new de(new Float32Array(H.length*3),3));let N=new fr(rt,new ks({map:S,size:I*$,vertexColors:!!W,color:W?16777215:14281215,transparent:!0,depthWrite:!1,blending:as}));return N.renderOrder=5,N},A=b(Ao.map(H=>[H.x,ui-3,H.y]),26,!0);n.add(A);let D=new ve,C=new ve;{let H=5,I=()=>(H=H*16807%2147483647)/2147483647,W=[],rt=[],N=[];Mh.forEach((et,k)=>{let j=Mh[(k+1)%Mh.length];W.push(et.x,ui,et.y,j.x,ui,j.y,et.x,ui,et.y,et.x,ui-et.len,et.y);for(let z=5;z<=et.len;z+=5.5)(I()<.1?N:rt).push([et.x+I()*2-1,ui-z,et.y+I()*2-1])}),D.add(new sa(new ze().setAttribute("position",new de(W,3)),new fo({color:12897492,transparent:!0,opacity:.55}))),C.add(b(rt,7),b(N,17)),D.add(C),n.add(D)}let P=(H,I,W,rt)=>{E.setColorAt(H,I?W.clone().lerp(new oe(1,1,1),.55):_),i.uniforms.uLampCol.value[H].copy(W).multiplyScalar(I?rt:0);let N=I?W:new oe(0,0,0);A.geometry.attributes.color.setXYZ(H,N.r,N.g,N.b)},B=()=>{E.instanceColor.needsUpdate=!0,A.geometry.attributes.color.needsUpdate=!0},V={season:!1,sople:!1},F=()=>{D.visible=V.season,C.visible=V.sople,i.uniforms.uIcicles.value=V.season&&V.sople?.18:0};return F(),{group:n,set(H,I,W=[255,214,165],rt=1){if(H==="sople"){V.sople=I,F();return}Ao.forEach((N,et)=>{let k=et<wr.length;(k?N.group!==H:H!=="led_front")||P(et,I,Jm(W),(k?190:260)*(.25+.75*rt))}),B()},setLeds(H){H.forEach((I,W)=>P(wr.length+W,Math.max(...I)>6,Jm(I),260)),B()},setSeason(H){V.season=H,F()}}}function Pf(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of _i){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}var e0=["salon","jadalnia","kuchnia","przedpokoj"];function Ih(i){let{rect:t}=_i.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=_i.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Ce.d:Ce.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}function n0(i,t,e,n,s){let r=0,o=1/0,l=null;for(let[a,c,h,u,f]of[[0,e[0],e[2],0,2],[1,e[1],e[3],1,3],[2,0,s,null,null]]){if(Math.abs(t[a])<1e-9){if(i[a]<c||i[a]>h)return!1;continue}let d=t[a]>0,p=((d?c:h)-i[a])/t[a],v=((d?h:c)-i[a])/t[a];r=Math.max(r,p),v<o&&(o=v,l=d?f:u)}return r<o&&(l===null||!n[l])}var tr=lt,i0=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Pe[i]=Pe[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function s0(i){let t=await new _a().loadAsync(i);return t.colorSpace=pe,t.anisotropy=16,t}function r0(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new dh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=gr,i.appendChild(f.domElement),f.domElement.style.display="block";let d=new ur,p=new ve;p.position.set(-Ce.w/2,0,-Ce.d/2);let v=new ve;v.add(p),l&&(v.scale.x=-1),d.add(v);let m=Qm(p),g={},y={eye:(J,dt)=>Math.min(1,1/((g[J]??1)+dt))},T=new Map,_=(J,dt={})=>{let xt=J+JSON.stringify(dt);return T.has(xt)||T.set(xt,new le({color:J,roughness:.8,...dt})),T.get(xt)},E=(J,dt,xt=!0)=>{let At=new He(J,dt);return At.castShadow=At.receiveShadow=xt,p.add(At),At};{let J=[],dt=[],xt=[],At=new oe;for(let{tag:wt,dir:Gt,pts:Ct}of Cf(e)){let Wt=Math.max(...Ct.map($t=>$t[2]));wt==="deck"?At.set(Gt[2]>0?11117723:9209727):Gt[2]>0&&Wt===e?At.set(4014924):Wt===0&&Gt[2]>0?At.set(9402979):Wt<=0?At.set(10130570):At.set(15855336);let zt=[Ct[0],Ct[3],Ct[2],Ct[1]];for(let $t of[0,1,2,0,2,3])J.push(zt[$t][0],zt[$t][2],zt[$t][1]),dt.push(Gt[0],Gt[2],Gt[1]),xt.push(At.r,At.g,At.b)}let Et=new ze;Et.setAttribute("position",new de(J,3)),Et.setAttribute("normal",new de(dt,3)),Et.setAttribute("color",new de(xt,3)),E(Et,m.apply(new le({vertexColors:!0,roughness:.9})))}let w=J=>{let Et=document.createElement("canvas");Et.width=2*525,Et.height=1750;let wt=Et.getContext("2d"),Gt=31,Ct=()=>(Gt=Gt*16807%2147483647)/2147483647;for(let zt=0;zt<10;zt++)for(let $t=0;$t<2;$t++){let te=$t*525,re=(9-zt)*175;wt.save(),wt.beginPath(),wt.rect(te,re,525,175),wt.clip(),wt.fillStyle=J.base,wt.fillRect(te,re,525,175);for(let fe=0;fe<16;fe++){wt.save(),wt.translate(te+Ct()*525,re+Ct()*175),wt.scale(525*(.08+Ct()*.2),175*(.15+Ct()*.35));let me=wt.createRadialGradient(0,0,0,0,0,1),ye=Ct()<.5?"120,114,108":"230,227,222";me.addColorStop(0,`rgba(${ye},.16)`),me.addColorStop(1,`rgba(${ye},0)`),wt.fillStyle=me,wt.fillRect(-1,-1,2,2),wt.restore()}if(J.waves==="all"||zt>=4&&zt<7)for(let fe=0;fe<9;fe++){let me=re+(fe+.5)*175/9,ye=3+Ct()*4,qe=Ct()*6;for(let[Ue,fn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){wt.beginPath();for(let Ie=0;Ie<=525;Ie+=15)wt.lineTo(te+Ie,me+Ue+Math.sin(Ie/60+qe)*ye+Math.sin(Ie/23+qe*2)*1.5);wt.strokeStyle=fn,wt.lineWidth=3,wt.stroke()}}wt.restore()}wt.fillStyle=J.joint;for(let zt=0;zt<=10;zt++)wt.fillRect(0,zt*175-2,2*525,4);for(let zt=0;zt<=2;zt++)wt.fillRect(zt*525-2,0,4,1750);let Wt=new Dn(Et);return Wt.colorSpace=pe,Wt.wrapS=Wt.wrapT=wn,Wt.anisotropy=8,Wt},x=J=>new le({map:w(J),roughness:.45,side:Re}),S=x({base:"#dedbd6",joint:"#6f6962"}),$=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:J,n:dt,at:xt,span:[At,Et],joint:wt,door:Gt,z:[Ct,Wt]=[0,e-.2],zJoint:zt=0},$t)=>{let te=dt==="n"||dt==="s",re=dt==="s"||dt==="e"?1:-1,fe=Gt?[[Gt[1],Ct],[Et,Ct],[Et,Wt],[At,Wt],[At,gn],[Gt[1],gn]]:[[At,Ct],[Et,Ct],[Et,Wt],[At,Wt]],me=new Ui(new be(fe.map(([Me,tn])=>new Ft(Me,tn)))),{position:ye,uv:qe,normal:Ue}=me.attributes,fn=xt+re*.4;for(let Me=0;Me<ye.count;Me++){let tn=ye.getX(Me),Ye=ye.getY(Me);qe.setXY(Me,(tn-wt)/150,(Ye-zt)/250),te?(ye.setXYZ(Me,tn,Ye,fn),Ue.setXYZ(Me,0,0,re)):(ye.setXYZ(Me,fn,Ye,tn),Ue.setXYZ(Me,re,0,0))}let Ie=E(me,$t,!1);return Ie.receiveShadow=!0,Ie.userData.tap=["surface",J],{m:Ie,wall:[te?1:0,xt]}};for(let J of rm){let{m:dt,wall:xt}=b(J,S);dt.userData.wall=xt}let A=[S,$];{let{room:J,rect:[dt,xt,At,Et],h:wt}=Ba,Gt=E(new Ne(At-dt,wt,Et-xt),_(10131089));Gt.position.set((dt+At)/2,wt/2,(xt+Et)/2),Gt.userData.tap=["surface",J],b({room:J,n:"w",at:dt,span:[xt,Et],joint:Et-75,z:[0,wt],zJoint:wt},$),b({room:J,n:"s",at:Et,span:[dt,At],joint:dt,z:[0,wt],zJoint:wt},$);let Ct=$.clone();Ct.color.setScalar(.8);let Wt=new Ge(At-dt,Et-xt).rotateX(-Math.PI/2).translate((dt+At)/2,wt+.1,(xt+Et)/2);for(let te=0,re=Wt.attributes.position;te<re.count;te++)Wt.attributes.uv.setXY(te,(re.getZ(te)-(Et-75))/150,(re.getX(te)-dt+3)/250);A.push(Ct);let zt=E(Wt,Ct,!1);zt.receiveShadow=!0,zt.userData.tap=["surface",J],E(new Ne(1.2,1.2,Et-xt),new le({color:14210252,roughness:.35,metalness:.3})).position.set(dt,wt,(xt+Et)/2)}let D=hm({root:p,mat:_,wallHeight:e,ambient:y,surfaces:A}),C={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c1bfbb","#bab8b5","#c8c6c2","#b5b3b0","#bebcb8"],dark:"112,111,111",light:"224,224,222",grain:["#86837f","#e5e3df"],fine:380,knots:.55,joint:"#3b3a3b",jointPx:4}},P=240,B=J=>{let xt=2048/P,At=document.createElement("canvas");At.width=At.height=2048;let Et=At.getContext("2d"),wt=J.seed,Gt=()=>(wt=wt*16807%2147483647)/2147483647,Ct=20*xt,Wt=120*xt,zt=J.tones,$t=document.createElement("canvas");$t.width=Math.ceil(Ct),$t.height=Math.ceil(Wt);let te=$t.getContext("2d");for(let re=0;re<12;re++)for(let fe=0;fe<2;fe++){te.globalAlpha=1,te.fillStyle=zt[Math.floor(Gt()*zt.length)],te.fillRect(0,0,Ct,Wt);for(let ye=0;ye<9;ye++){let qe=Gt()*Ct,Ue=Gt()*Wt,fn=Ct*(.08+Gt()*.2),Ie=Wt*(.12+Gt()*.3);te.save(),te.translate(qe,Ue),te.scale(fn,Ie);let Me=te.createRadialGradient(0,0,0,0,0,1),tn=Gt()<.62;Me.addColorStop(0,`rgba(${tn?J.dark:J.light},.22)`),Me.addColorStop(1,`rgba(${tn?J.dark:J.light},0)`),te.fillStyle=Me,te.fillRect(-1,-1,2,2),te.restore()}for(let ye=0;ye<(J.fine||170);ye++){let qe=Gt()*Ct,Ue=Gt()*Wt,fn=Wt*(.05+Gt()*.3),Ie=Gt()*6-3;te.globalAlpha=.08+Gt()*.18,te.strokeStyle=J.grain[Gt()<.7?0:1],te.lineWidth=.6+Gt()*1.1,te.beginPath(),te.moveTo(qe,Ue),te.quadraticCurveTo(qe+Ie,Ue+fn/2,qe,Ue+fn),te.stroke()}if(Gt()<J.knots){let ye=Ct*(.25+Gt()*.5),qe=Wt*(.1+Gt()*.8);for(let Ue=4;Ue>0;Ue--)te.globalAlpha=.08,te.fillStyle="#5d524b",te.beginPath(),te.ellipse(ye,qe,Ue*2.2,Ue*5,0,0,7),te.fill()}let me=(re%2*40+fe*120)*xt;for(let ye of[me,me-2048])Et.drawImage($t,re*Ct,ye),Et.fillStyle=J.joint,Et.fillRect(re*Ct,ye-J.jointPx/2,Ct,J.jointPx)}Et.fillStyle=J.joint;for(let re=0;re<=12;re++)Et.fillRect(re*Ct-J.jointPx/2,0,J.jointPx,2048);return At},V={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},F=(J,dt)=>{let Et=document.createElement("canvas");Et.width=Et.height=2048;let wt=Et.getContext("2d"),Gt=dt.seed,Ct=()=>(Gt=Gt*16807%2147483647)/2147483647,Wt=($t,te,re,fe,me,ye)=>{wt.save(),wt.translate($t,te),wt.scale(re,fe);let qe=wt.createRadialGradient(0,0,0,0,0,1);qe.addColorStop(0,`rgba(${me},${ye})`),qe.addColorStop(1,`rgba(${me},0)`),wt.fillStyle=qe,wt.fillRect(-1,-1,2,2),wt.restore()},zt=($t,te,re,fe,me)=>{let ye=re,qe=[],Ue=[],fn=Math.ceil(fe/9);for(let Ie=0;Ie<=fn;Ie++){let Me=Math.sin(Math.PI*Ie/fn),tn=me*Me*(.35+Ct()*.65)+.6;re+=(Ct()-.5)*.7+(ye-re)*.25,$t+=Math.cos(re)*9,te+=Math.sin(re)*9;let Ye=-Math.sin(re),dn=Math.cos(re);qe.push([$t+Ye*tn,te+dn*tn]),Ue.unshift([$t-Ye*tn*.6,te-dn*tn*.6])}wt.beginPath(),[...qe,...Ue].forEach(([Ie,Me],tn)=>tn?wt.lineTo(Ie,Me):wt.moveTo(Ie,Me)),wt.closePath(),wt.fillStyle="rgba(168,154,142,.55)",wt.fill(),wt.beginPath(),qe.forEach(([Ie,Me],tn)=>tn?wt.lineTo(Ie,Me):wt.moveTo(Ie,Me)),wt.strokeStyle="rgba(128,108,94,.6)",wt.lineWidth=1.8,wt.stroke()};for(let $t=0;$t<4;$t++)for(let te=0;te<4;te++){let re=$t*512,fe=te*512;if(wt.save(),wt.beginPath(),wt.rect(re,fe,512,512),wt.clip(),wt.fillStyle=dt.base[Math.floor(Ct()*dt.base.length)],wt.fillRect(re,fe,512,512),J==="marmur"){let me=(Ct()<.7?.95:2.2)+(Ct()-.5)*.4;zt(re+Ct()*512*.45,fe-10,me,512*(.8+Ct()*.6),13),Ct()<.75&&zt(re+Ct()*512,fe+Ct()*512*.4,me+.3,512*(.4+Ct()*.5),7);for(let ye=0;ye<2;ye++)zt(re+Ct()*512,fe+Ct()*512,me-.8+Ct(),512*(.2+Ct()*.4),1.5)}else if(J==="beton"){for(let me=0;me<26;me++)Wt(re+Ct()*512,fe+Ct()*512,512*(.08+Ct()*.25),512*(.06+Ct()*.18),Ct()<.5?"128,119,110":"214,208,199",.09);wt.fillStyle="rgba(96,88,80,.22)";for(let me=0;me<160;me++)wt.fillRect(re+Ct()*512,fe+Ct()*512,1.5,1.5)}wt.restore()}wt.fillStyle=dt.joint;for(let $t=0;$t<=4;$t++)wt.fillRect($t*512-dt.jointPx/2,0,dt.jointPx,2048),wt.fillRect(0,$t*512-dt.jointPx/2,2048,dt.jointPx);return Et},H=J=>{let dt=new Dn(C[J]?B(C[J]):F(J,V[J]));return dt.colorSpace=pe,dt.wrapS=dt.wrapT=wn,dt.anisotropy=8,dt},I=Object.fromEntries([...Object.keys(C),...Object.keys(V)].map(J=>[J,H(J)])),W=new Map;for(let J of _i){let[dt,xt,At,Et]=J.rect,Gt=[J.poly||[[dt,xt],[At,xt],[At,Et],[dt,Et]],...(J.progi||[]).map(([ye,qe,Ue,fn])=>[[ye,qe],[Ue,qe],[Ue,fn],[ye,fn]])],Ct=new Ui(Gt.map(ye=>new be(ye.map(([qe,Ue])=>new Ft(qe,-Ue))))).rotateX(-Math.PI/2),Wt=Ct.attributes.uv,zt=Ct.attributes.position,$t=P,[te,re]=V[J.floor]?.origin||[0,0];for(let ye=0;ye<Wt.count;ye++)Wt.setXY(ye,(zt.getX(ye)-te)/$t,(zt.getZ(ye)-re)/$t);let fe=new le({map:I[J.floor],roughness:.85}),me=E(Ct,fe,!1);me.receiveShadow=!0,me.position.y=.3,me.userData.tap=["surface",J.id],W.set(J.id,me),J.id==="wc"&&A.push(me.material),r&&p.add(vt(o[J.id]||J.name,...J.label||[(dt+At)/2,(xt+Et)/2]))}let rt=dm({root:p,mat:_,wallHeight:e,ambient:y,floor:W.get("sypialnia").material}),N=gm({root:p,mat:_,wallHeight:e,ambient:y,floor:W.get("pokoj_pn").material}),et=xm({root:p,mat:_,wallHeight:e,ambient:y,floor:W.get("pokoj_pd").material}),k=_m({root:p,mat:_,wallHeight:e,ambient:y,floor:W.get("lazienka").material}),j=ym({root:p,mat:_,wallHeight:e,ambient:y,floor:W.get("wiatrolap").material}),z=vm({root:p,mat:_,wallHeight:e,ambient:y,floor:W.get("garderoba").material}),it=bm({root:p,mat:_,wallHeight:e,floor:W.get("spizarnia").material}),ot=Lm({root:p,mat:_,wallHeight:e,ambient:y,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(J=>W.get(J).material)});Zm(E,m),jm(E,m);let pt=Fm(p,m),_t=()=>{D.refreshShadows(),rt.refreshShadows(),N.refreshShadows(),et.refreshShadows(),k.refreshShadows(),j.refreshShadows(),z.refreshShadows(),ot.refreshShadows()};function vt(J,dt,xt){let At=document.createElement("canvas"),Et=At.getContext("2d"),wt="600 40px system-ui, sans-serif";Et.font=wt,At.width=Math.ceil(Et.measureText(J).width)+36,At.height=60,Et.font=wt,Et.fillStyle="rgba(25,30,38,.72)",Et.beginPath(),Et.roundRect(0,0,At.width,60,30),Et.fill(),Et.fillStyle="#fff",Et.textAlign="center",Et.textBaseline="middle",Et.fillText(J,At.width/2,32);let Gt=new Dn(At);Gt.colorSpace=pe;let Ct=new ia(new ho({map:Gt,depthTest:!1}));return Ct.position.set(dt,e,xt),Ct.scale.set(At.width*.42,At.height*.42,1),Ct.renderOrder=10,Ct}let Rt=(J,dt)=>{let xt=document.createElement("canvas");xt.width=xt.height=256;let At=xt.getContext("2d");At.fillStyle=J,At.fillRect(0,0,256,256);let Et=7,wt=()=>(Et=Et*16807%2147483647)/2147483647;for(let Gt=0;Gt<90;Gt++){let Ct=wt()*256,Wt=.6+wt()*2.2,zt=wt()*6-3;At.strokeStyle=dt[Gt%dt.length],At.lineWidth=Wt,At.globalAlpha=.25+wt()*.5,At.beginPath(),At.moveTo(Ct,0),At.bezierCurveTo(Ct+zt,80,Ct-zt,170,Ct,256),At.stroke()}return xt},ht=(J,dt)=>{let xt=new Dn(J);return xt.colorSpace=pe,xt.wrapS=xt.wrapT=wn,xt.repeat.set(...dt),new le({map:xt,roughness:.6})},G=Rt("#b57d35",["#8a5418","#d29c4e","#70420f"]),O=(()=>{let dt=document.createElement("canvas");dt.width=dt.height=1024;let xt=dt.getContext("2d");xt.fillStyle="#d8d8d6",xt.fillRect(0,0,1024,1024);let At=11,Et=()=>(At=At*16807%2147483647)/2147483647,wt=Gt=>{for(let Ct of[-1024,0,1024])xt.save(),xt.translate(Ct,0),Gt(),xt.restore()};for(let Gt=0;Gt<46;Gt++){let Ct=Et()*1024,Wt=14+Et()*60,zt=Et()<.5,$t=.12+Et()*.2;wt(()=>{let te=xt.createLinearGradient(Ct-Wt,0,Ct+Wt,0),re=zt?"188,188,186":"236,236,234";te.addColorStop(0,`rgba(${re},0)`),te.addColorStop(.5,`rgba(${re},${$t*2})`),te.addColorStop(1,`rgba(${re},0)`),xt.fillStyle=te,xt.fillRect(Ct-Wt,0,2*Wt,1024)})}for(let Gt=0;Gt<2600;Gt++){let Ct=Et()*1024,Wt=Et()*1024,zt=60+Et()*260,$t=(Et()-.35)*zt*.09,te=(Et()-.5)*7,re=Et();xt.strokeStyle=re<.55?"rgb(182,182,180)":re<.6?"rgb(150,150,149)":"rgb(238,238,236)",xt.globalAlpha=.1+Et()*.22,xt.lineWidth=.8+Et()*1.4;for(let fe of[0,-1024])wt(()=>{xt.beginPath(),xt.moveTo(Ct,Wt+fe),xt.quadraticCurveTo(Ct+$t/2+te,Wt+fe+zt/2,Ct+$t,Wt+fe+zt),xt.stroke()})}xt.strokeStyle="rgb(160,160,161)",xt.lineWidth=1;for(let Gt=0;Gt<70;Gt++){let Ct=Et()*1024,Wt=Et()*1024,zt=8+Et()*22;for(let $t=0;$t<zt;$t++){let te=Ct+(Et()-.5)*20,re=(Wt+$t*14+Et()*10)%1024;xt.globalAlpha=.12+Et()*.2,xt.beginPath(),xt.moveTo(te,re),xt.lineTo(te,re+4+Et()*9),xt.stroke()}}return dt})(),L=m.apply(ht(G,[1/90,1/90])),U=m.apply(ht(G,[1,1])),Z=ht(O,[1/100,1/100]),Q=_(11842480,{metalness:.15,roughness:.4}),tt=(J,dt,xt,At,Et,wt,Gt,Ct)=>{let Wt=new be;Wt.moveTo(dt,0),Wt.lineTo(dt,gn),Wt.lineTo(xt,gn),Wt.lineTo(xt,0),Wt.lineTo(Et,0),Wt.lineTo(Et,gn-5),Wt.lineTo(At,gn-5),Wt.lineTo(At,0),Wt.closePath();let zt=new Oe(Wt,{depth:Gt-wt,bevelEnabled:!1}),$t=E(zt,Ct);J?$t.position.z=wt:($t.rotation.y=-Math.PI/2,$t.position.x=Gt)},mt=(J,dt,xt,At,Et,wt,Gt)=>{let Ct=new be,Wt=5,zt=gn+Wt;Ct.moveTo(dt-Wt,0),Ct.lineTo(dt-Wt,zt),Ct.lineTo(xt+Wt,zt),Ct.lineTo(xt+Wt,0),Ct.lineTo(Et,0),Ct.lineTo(Et,gn-5),Ct.lineTo(At,gn-5),Ct.lineTo(At,0),Ct.closePath();let $t=E(new Oe(Ct,{depth:1.2,bevelEnabled:!1}),Z),te=Gt>0?wt:wt-1.2;$t.userData.wall=[J?1:0,wt],J?$t.position.z=te:($t.rotation.y=-Math.PI/2,$t.position.x=te+1.2)},Tt=gn-6,ft=.161,Y=[.068,.911],qt=[[.183,.21],[.331,.357],[.477,.502],[.624,.652],[.769,.797]],Vt=new le({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Xt=J=>{let At=document.createElement("canvas");At.width=768,At.height=1920;let Et=At.getContext("2d"),wt=ft*768,Gt=O.width,Ct=[0,Y[0],...qt.map(([zt,$t])=>(zt+$t)/2),Y[1],1].map(zt=>zt*1920);for(let zt=0;zt+1<Ct.length;zt++){let $t=Ct[zt+1]-Ct[zt];Et.save(),Et.translate(0,Ct[zt+1]),Et.rotate(-Math.PI/2),Et.drawImage(O,zt*311%(Gt-$t),0,$t,Gt,0,0,$t,768*1.3),Et.restore()}[0,768-wt].forEach((zt,$t)=>{for(let te=0;te<1920;te+=Gt)Et.drawImage(O,90+$t*480,0,wt,Gt,zt,te,wt,Gt)});let Wt=(zt,$t=.6,te=3)=>{Et.fillStyle=`rgba(112,112,114,${$t})`,Et.fillRect(wt,zt,768-2*wt,te)};for(let zt of Y)Wt(zt*1920);return Et.fillStyle="rgba(112,112,114,.75)",Et.fillRect(wt-1,0,3,1920),Et.fillRect(768-wt-2,0,3,1920),qt.slice(J).forEach(([zt,$t])=>{Et.fillStyle="rgba(96,96,98,.08)",Et.fillRect(wt,zt*1920,768-2*wt,($t-zt)*1920),Wt(zt*1920,.65,3),Wt($t*1920,.65,3)}),At},kt=new Map,ie=(J,dt)=>{let xt=new ve,At=new be,Et=ft*J;At.moveTo(0,0),At.lineTo(J,0),At.lineTo(J,Tt),At.lineTo(0,Tt),At.closePath();for(let[Gt,Ct]of qt.slice(0,dt)){let Wt=Tt*(1-Gt),zt=Tt*(1-Ct),$t=new Sn;$t.moveTo(Et,zt),$t.lineTo(Et,Wt),$t.lineTo(J-Et,Wt),$t.lineTo(J-Et,zt),$t.closePath(),At.holes.push($t);let te=new He(new Ne(J-2*Et,Wt-zt,1.2),Vt);te.position.set(J/2,(zt+Wt)/2,0),xt.add(te)}kt.has(dt)||kt.set(dt,Xt(dt));let wt=new He(new Oe(At,{depth:4,bevelEnabled:!1}).translate(0,0,-2),ht(kt.get(dt),[1/J,1/Tt]));return wt.material.map.anisotropy=8,wt.castShadow=wt.receiveShadow=!0,xt.add(wt),xt},Kt=(J,dt,xt)=>(J.userData.tap=[dt,xt],J),he=new Map;for(let J of Mr){let dt=J.closed[0]!==0,[xt,At]=J.hinge,Et=Sr.find(([Ie,Me,tn,Ye])=>xt>=Ie&&xt<=tn&&At>=Me&&At<=Ye),wt=dt?xt:At,Gt=wt+(dt?J.closed[0]:J.closed[1])*J.w,Ct=dt?At:xt,Wt=-(dt?J.swing[1]:J.swing[0]),zt=dt?Et[3]-Et[1]:Et[2]-Et[0],$t=J.exterior?12:zt,[te,re]=[Ct,Ct+Wt*$t].sort((Ie,Me)=>Ie-Me),[fe,me]=dt?[Et[0],Et[2]]:[Et[1],Et[3]];if(tt(dt,fe,me,Math.min(wt,Gt),Math.max(wt,Gt),te,re,J.exterior?_(3093559):Z),!J.exterior)for(let[Ie,Me]of[[te,-1],[re,1]])mt(dt,fe,me,Math.min(wt,Gt),Math.max(wt,Gt),Ie,Me);let ye=Kt(new ve,"door",J.id);ye.position.set(xt,0,At),ye.userData.wall=[dt?1:0,Ct],p.add(ye);let qe=Math.atan2(-J.closed[1],J.closed[0]),Ue=-Math.sign(Math.sin(qe)*J.swing[0]+Math.cos(qe)*J.swing[1]),fn=(Ie,Me,tn,Ye,dn)=>{let bn=new He(Ie,Me);bn.position.set(tn,Ye,dn),bn.castShadow=bn.receiveShadow=!0,ye.add(bn)};if(J.exterior){fn(new Ne(J.w,Tt,4),_(3685954),J.w/2,Tt/2+.8,Ue*2);let Ie=(Ye,dn,bn)=>fn(new Oe(new be(Ye.map(Ir=>new Ft(...Ir))),{depth:dn,bevelEnabled:!1}).translate(0,0,-dn/2),bn,0,0,Ue*2),Me=Ye=>30+22*((Ye-98)/68)**2,tn=18;for(let[Ye,dn]of[[30,58],[63,93],[99,129],[136,166]])for(let[bn,Ir,No]of[[0,4.8,_(12894909,{roughness:.4})],[3.2,5.2,_(11123910,{roughness:.12})]])Ie([[Me(Ye)+bn,Ye+bn],[Me(Ye)+tn-bn,Ye+bn],[Me(dn)+tn-bn,dn-bn],[Me(dn)+bn,dn-bn]],Ir,No)}else{let Ie=ie(J.w,J.glass);Ie.position.set(0,.8,Ue*2),ye.add(Ie)}for(let Ie of[-1,1]){let Me=Ue*2+Ie*2.4;fn(new Ne(5,5,.8),Q,J.w-6,105,Me),fn(new Ne(5,5,.8),Q,J.w-6,98,Me),fn(new Ne(1.6,1.6,4),Q,J.w-6,105,Me+Ie*2),fn(new Ne(13,1.6,1.4),Q,J.w-11.7,105,Me+Ie*4)}he.set(J.id,Ie=>{let Me=Rn.degToRad(Ie),tn=J.closed[0]*Math.cos(Me)+J.swing[0]*Math.sin(Me),Ye=J.closed[1]*Math.cos(Me)+J.swing[1]*Math.sin(Me);ye.rotation.y=Math.atan2(-Ye,tn)})}{let J=Ks,dt=ie(J.y1-J.y0,J.glass),xt=(J.y1-J.y0)/2;dt.rotation.y=-Math.PI/2,p.add(dt);let At=new ve;p.add(At);let Et=(zt,$t,te)=>{let re=new He(new Te(zt,zt,$t,28).rotateZ(Math.PI/2),te);return At.add(re),re};Et(2.9,4.5,Q),Et(2.2,4.7,_(3816253,{roughness:.5}));for(let zt of[-1,1])Et(2.2,.2,Q).position.set(zt*2.36,0,0),At.children.at(-1).scale.z=.35;let wt=J.y1-J.y0+J.travel+6,Gt=ht(O,[.13,wt/100]);Gt.map.center.set(.5,.5),Gt.map.rotation=Math.PI/2;let Ct=E(new Ne(7.5,13,wt),Gt);Ct.position.set(J.x+.2,gn+1,(J.y0+J.y1-J.travel)/2),Kt(dt,"door",J.id),dt.userData.wall=At.userData.wall=Ct.userData.wall=[0,J.x];let Wt=[-1,1].map(zt=>[zt,E(new Ne(1.5,16,4),Q)]);for(let[,zt]of Wt)zt.userData.wall=[0,J.x];he.set(J.id,zt=>{let $t=(J.y0+J.y1)/2-zt*J.travel;dt.position.set(J.x+1.8,4,$t-xt);for(let[te,re]of Wt)re.position.set(J.x-.7,gn-1,$t+te*28);At.position.set(J.x+1.8,103,$t+xt-6)})}let R=new le({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),M=_(15921388,{roughness:.4}),at=(J,dt,xt,At,Et=[[xt,J-xt]])=>{let wt=new be;wt.moveTo(0,0),wt.lineTo(J,0),wt.lineTo(J,dt),wt.lineTo(0,dt),wt.closePath();for(let[Ct,Wt]of Et){let zt=new Sn;zt.moveTo(Ct,xt),zt.lineTo(Ct,dt-xt),zt.lineTo(Wt,dt-xt),zt.lineTo(Wt,xt),zt.closePath(),wt.holes.push(zt)}let Gt=new He(new Oe(wt,{depth:At,bevelEnabled:!1}).translate(0,0,-At/2),L);return Gt.castShadow=Gt.receiveShadow=!0,Gt},K=(J,dt)=>{let xt=new He(new Ge(J,dt),R);return xt.position.set(J/2,dt/2,0),xt},X=(J,dt,xt,At,Et,wt,Gt,Ct)=>{let Wt=new He(new Ne(dt,xt,At),Ct);return Wt.position.set(Et,wt,Gt),Wt.castShadow=Wt.receiveShadow=!0,J.add(Wt),Wt},ct=(()=>{let J=document.createElement("canvas");J.width=256,J.height=32;let dt=J.getContext("2d");return dt.drawImage(G,0,0,256,256,0,0,256,32),dt.fillStyle="rgba(255,230,180,.35)",dt.fillRect(0,2,256,5),dt.fillStyle="rgba(50,25,0,.55)",dt.fillRect(0,26,256,6),J})();for(let J of qn){let[dt,xt,At,Et]=J.rect,wt=J.outer==="n"||J.outer==="s",Gt=wt?At-dt:Et-xt,Ct=J.z1-J.z0,Wt=Kt(new ve,"shutter",J.id),[zt,$t,te]={n:[dt,xt,0],s:[At,Et,Math.PI],e:[At,xt,-Math.PI/2],w:[dt,Et,Math.PI/2]}[J.outer];Wt.position.set(zt,J.z0,$t),Wt.rotation.y=te,Wt.userData.wall=wt?[1,xt]:[0,dt],p.add(Wt);let re=J.outer==="s"||J.outer==="w",fe=J.sashes.length,me=Gt/fe,ye=J.sashes.map((Ye,dn)=>[dn*me,(dn+1)*me]),qe=at(Gt,Ct,6,7,ye.map(([Ye,dn],bn)=>[Ye+(bn?3:6),dn-(bn<fe-1?3:6)]));qe.position.z=J.depth,Wt.add(qe),J.sashes.forEach((Ye,dn)=>{let[bn,Ir]=ye[re?fe-1-dn:dn],No=bn+(bn===0?4:1),Vf=Ir-(Ir===Gt?4:1),ja=Vf-No,Ka=Ct-8;if(!Ye){let Ja=K(ja,Ka);Ja.position.set((No+Vf)/2,Ct/2,J.depth),Wt.add(Ja);return}let Uo=Kt(new ve,"window",Ye);Uo.position.set(No,4,J.depth+(J.psk?7.5:4.5));let eg=at(ja,Ka,J.psk?8:7,5);Uo.add(eg,K(ja,Ka));let ng=bn===0&&fe>1?ja-3.5:3.5;X(Uo,2,12,2.5,ng,Math.min(Ka*.45,100),4,Q),Wt.add(Uo),he.set(`okno:${Ye}`,Ja=>{Uo.rotation.x=Rn.degToRad(Ja)})});let Ue=Math.min(17,Ct*.22),fn=J.depth-4.5,Ie=Kt(new ve,"shutter",J.id);X(Ie,Gt,Ue,fn,Gt/2,Ct-Ue/2,fn/2,U);for(let Ye of[2,Gt-2])X(Ie,4,Ct-Ue,5,Ye,(Ct-Ue)/2,6,U);let Me=new Dn(ct);Me.colorSpace=pe,Me.wrapS=Me.wrapT=wn;let tn=X(Ie,Gt-6,1,2,Gt/2,0,6,m.apply(new le({map:Me,roughness:.6})));if(Wt.add(Ie),he.set(`roleta:${J.id}`,Ye=>{let dn=Math.max(0,Math.min(1,Ye))*(Ct-Ue);tn.visible=dn>.5,tn.scale.y=Math.max(dn,.5),tn.position.y=Ct-Ue-dn/2,Me.repeat.set(1,dn/5.5)}),J.z0>0&&J.id!=="kuchnia"){let Ye=wt?Et-xt:At-dt;X(Wt,Gt+8,3,14,Gt/2,1.5,Ye+2,J.id.startsWith("pokoj_")?U:M)}}let gt=new ya(16777215,10131087,1.9);d.add(gt);let st=new _o(16774374,1.15);st.position.set(-600,1400,700),st.castShadow=!0,st.shadow.mapSize.set(2048,2048),Object.assign(st.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),st.shadow.bias=-4e-4,st.shadow.normalBias=1.2,d.add(st);let ut=new _o(16777215,.75);ut.position.set(-350,1400,500),d.add(ut);{let dt=[[2,2],[Ce.w-2,2],[Ce.w-2,Ce.d-2],[932.5,Ce.d-2],[932.5,892],[383.5,892],[383.5,Ce.d-2],[2,Ce.d-2]],xt=new He(new Ui(new be(dt.map(([At,Et])=>new Ft(At,-Et)))).rotateX(-Math.PI/2),new rn({colorWrite:!1,depthWrite:!1,side:Re}));if(xt.position.set(-Ce.w/2,e-.8,-Ce.d/2),l&&(xt.scale.x=-1,xt.position.x*=-1),xt.castShadow=!0,d.add(xt),u!==void 0){let At=hi.over,Et=new be([[-At,-At],[Ce.w+At,-At],[Ce.w+At,Ce.d+At],[-At,Ce.d+At]].map(([Wt,zt])=>new Ft(Wt,-zt)));Et.holes.push(new Sn(dt.map(([Wt,zt])=>new Ft(Wt,-zt))));let wt=new He(new Ui(Et).rotateX(-Math.PI/2),xt.material);wt.position.copy(xt.position).setY(hi.soffit),wt.scale.copy(xt.scale),wt.castShadow=!0;let Gt=[];for(let{dir:Wt,pts:zt}of Cf(e)){let[$t,te]=[0,1].map(me=>(zt[0][me]+zt[2][me])/2),re=[$t+Wt[0]*5,te+Wt[1]*5];if(!Wt[2]&&zt.some(me=>me[2]>0)&&(re[0]<0||re[1]<0||re[0]>Ce.w||re[1]>Ce.d||re[0]>383.5&&re[0]<932.5&&re[1]>894))for(let me of[0,1,2,0,2,3])Gt.push(zt[me][0]-Wt[0]*4,zt[me][2],zt[me][1]-Wt[1]*4)}let Ct=new He(new ze().setAttribute("position",new de(Gt,3)),xt.material);Ct.position.copy(xt.position).setY(0),Ct.scale.copy(xt.scale),Ct.castShadow=!0,d.add(wt,Ct)}}let bt=new Kn(24,1,100,2e4),Yt=[];for(let J of[-Ce.w/2,Ce.w/2])for(let dt of[-Ce.d/2-260,Ce.d/2+120])for(let xt of[-47,e])Yt.push(new tr(J,xt,dt));let nt=[];{let J=Ce.w/2+hi.over+5,dt=Ce.d/2+hi.over+5;for(let xt of[-J,J])for(let At of[-dt,dt])for(let Et of[-47,hi.fascia])nt.push(new tr(xt,Et,At));for(let xt of[-190,190])nt.push(new tr(xt,627,0))}let yt=!1,Mt=!1,Dt=new tr(0,0,-50),Ot=3e3,Zt=(J,dt)=>{let xt=Rn.degToRad(J),At=Rn.degToRad(dt);bt.position.set(Math.sin(At)*Math.cos(xt),Math.sin(xt),Math.cos(At)*Math.cos(xt)).multiplyScalar(Ot).add(Dt),bt.lookAt(Dt),bt.updateMatrixWorld()},Jt=50,Bt=J=>{let[dt,xt,At,Et]=Qt.rect,wt=[];for(let Gt of[dt,At])for(let Ct of[xt,Et])for(let Wt of[0,e])wt.push(p.localToWorld(new tr(Gt,Wt,Ct)));p.localToWorld(Dt.set((dt+At)/2,e*.36,(xt+Et)/2)),Ot=1500;for(let Gt=0;Gt<6;Gt++){let Ct=0;for(let Wt=0;Wt<360;Wt+=30){Zt(Jt,Wt);for(let zt of wt){let $t=zt.clone().project(bt);Ct=Math.max(Ct,Math.abs($t.x),Math.abs($t.y))}}Ot*=Ct/.9}Zt(Jt,J)},Pt=()=>{if(Qt)return Bt(vn.getAzimuthalAngle()*Rn.RAD2DEG);let J=yt?9:n,dt=yt?24:s,xt=yt?nt:Yt;Dt.set(0,0,-50);for(let At=0;At<8;At++){Zt(J,dt);let Et=xt.map($t=>$t.clone().project(bt)),wt=Et.map($t=>$t.x),Gt=Et.map($t=>$t.y),Ct=(Math.max(...wt)+Math.min(...wt))/2,Wt=(Math.max(...Gt)+Math.min(...Gt))/2,zt=Math.tan(Rn.degToRad(bt.fov/2))*Ot;Dt.addScaledVector(new tr().setFromMatrixColumn(bt.matrixWorld,0),Ct*zt*bt.aspect),Dt.addScaledVector(new tr().setFromMatrixColumn(bt.matrixWorld,1),Wt*zt),Ot*=Math.max((Math.max(...wt)-Math.min(...wt))/2,(Math.max(...Gt)-Math.min(...Gt))/2)/.96}Zt(J,dt)},Nt=0,Ut=()=>{Nt||(Nt=requestAnimationFrame(()=>{Nt=0,Za()}))},jt=p.children.filter(J=>J.isSprite),Qt=null,ee=0,$e=0;d.traverse(J=>{J.isLight&&J.layers.enable(1)});let In=[[1,0],[0,1],[-1,0],[0,-1]].map(([J,dt])=>new ri(new tr(J,0,dt),0)),Ci=new He(new Ge(2,2),new mi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));Ci.frustumCulled=!1;let di=new ur;di.add(Ci);let Io=[],Qi=[];p.updateWorldMatrix(!0,!0);{let J=p.matrixWorld.clone().invert(),dt=new Ni;p.traverse(At=>{At.isMesh&&!At.userData.solid&&(dt.setFromObject(At).applyMatrix4(J),Qi.push({o:At,a:[dt.min.x,dt.min.z],z:[dt.min.y,dt.max.y],b:[dt.max.x,dt.max.z]}))});let xt=At=>{if(At.isMesh&&!At.userData.wall&&!At.userData.keep){let{min:Et,max:wt}=dt.setFromObject(At).applyMatrix4(J),Gt=Et.y>20&&Pf((Et.x+wt.x)/2,(Et.z+wt.z)/2,20),Ct=Gt&&Ih(Gt).rect;Ct&&[[wt.x-Ct[0],Et.x-Ct[0]],[wt.z-Ct[1],Et.z-Ct[1]],[Ct[2]-Et.x,Ct[2]-wt.x],[Ct[3]-Et.z,Ct[3]-wt.z]].forEach(([Wt,zt],$t)=>{Wt>0&&(Wt<3.95||Wt<12&&Wt+zt<1)&&(At.userData.wall=[$t%2,Ct[$t]])})}At.userData.wall?Io.push(At):At.children.forEach(xt)};xt(p)}let Ar=new ur,sr=Ar.add(new ve).children[0];sr.matrixAutoUpdate=!1,sr.matrix.copy(p.matrixWorld);let Rr=[0,1,2,3].map(()=>{let J=new He(new Ge(1,e),new rn({color:4146509,side:Re}));return J.visible=!1,sr.add(J),J}),Cr=[[903.5,965.5,0,e],[877,903.5,gn,e]].map(([J,dt,xt,At])=>{let Et=new He(new Ge(dt-J,At-xt),Rr[0].material);return Et.position.set((J+dt)/2,(xt+At)/2,578.85),Et.visible=!1,sr.add(Et),Et}),Lo=J=>{let dt=J.userData.wall;return dt&&[dt[0],dt[0]+2].some(xt=>Qt.near[xt]&&Math.abs(dt[1]-Qt.rect[xt])<40)},Do=()=>{let J=p.worldToLocal(bt.position.clone()),{rect:dt,walls:xt}=Qt;Qt.near=[],Qt.at=[],In.forEach((At,Et)=>{let wt=Et<2?-1:1,Gt=wt*((Et%2?J.z:J.x)-dt[Et])>0,Ct=dt[Et]+wt*(Gt?-.2:xt[Et]&&xt[Et]-.3);Qt.near[Et]=Gt,Qt.at[Et]=Ct,At.normal.set(Et%2?0:-wt,0,Et%2?-wt:0),At.constant=wt*Ct,At.applyMatrix4(p.matrixWorld)})},Ns=66,kh=96,Pr=new Map,Ya=(J,dt)=>{let xt=J+dt,{rect:At,walls:Et}=Ih(J),wt=dt%2;if(Pr.has(xt))return Pr.get(xt);let Gt=fe=>dt<2?fe.b[wt]-At[dt]:At[dt]-fe.a[wt],Ct=fe=>dt<2?fe.a[wt]-At[dt]:At[dt]-fe.b[wt],Wt=(fe,me)=>(fe.a[me]+fe.b[me])/2,zt=(fe,me,ye)=>Math.min(fe.b[ye],me.b[ye])-Math.max(fe.a[ye],me.a[ye]),$t=Et[dt]?Qi.filter(fe=>(fe.o.userData.stands??dt)===dt&&fe.z[1]>4&&fe.z[0]<215&&Gt(fe)>0&&Gt(fe)<=kh&&[0,1].every(me=>Wt(fe,me)>At[me]&&Wt(fe,me)<At[me+2])):[],te=new Set($t.filter(fe=>fe.z[1]>90&&fe.z[0]<150&&(Gt(fe)<=Ns||Ct(fe)<8)));for(let fe=!0;fe;){fe=!1;for(let me of $t){if(te.has(me))continue;let ye=qe=>[0,1].every(Ue=>Wt(me,Ue)>qe.a[Ue]-3&&Wt(me,Ue)<qe.b[Ue]+3)||Gt(me)<=Ns&&[0,1].every(Ue=>zt(me,qe,Ue)>Math.min(1,(me.b[Ue]-me.a[Ue])/2));[...te].some(ye)&&(te.add(me),fe=!0)}}let re=[...te].map(fe=>fe.o);return Pr.set(xt,re),re},$a=()=>new Set(Qt.near.flatMap((J,dt)=>J?Ya(Qt.id,dt):[])),Hh=J=>{let dt=[...new Set([...J].flatMap(xt=>xt.material))].map(xt=>[xt,{blending:xt.blending,blendSrc:xt.blendSrc,blendDst:xt.blendDst,blendSrcAlpha:xt.blendSrcAlpha,blendDstAlpha:xt.blendDstAlpha,blendAlpha:xt.blendAlpha,colorWrite:xt.colorWrite,depthWrite:xt.depthWrite}]);bt.layers.set(1);for(let[xt]of dt)Object.assign(xt,{colorWrite:!1,depthWrite:!0});f.render(d,bt);for(let[xt,At]of dt)Object.assign(xt,{colorWrite:At.colorWrite,depthWrite:!1,blending:xc,blendSrc:vc,blendDst:bc,blendSrcAlpha:_c,blendDstAlpha:yc,blendAlpha:.3});f.render(d,bt);for(let[xt,At]of dt)Object.assign(xt,At);bt.layers.set(0)},Za=()=>{if(f.render(d,bt),!Qt||!ee)return;Do();let J=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,Ci.material.uniforms.a.value=.74*ee,f.render(di,bt),f.clearDepth(),f.clippingPlanes=In;let dt=Io.filter(wt=>wt.visible&&Lo(wt));dt.forEach(wt=>{wt.visible=!1});let xt=0;for(let wt=0;wt<4;wt++)for(let Gt of[(wt+1)%4,(wt+3)%4]){if(Qt.near[wt]||!Qt.walls[wt]||!Qt.near[Gt]||!Qt.walls[Gt])continue;let Ct=Rr[xt++],Wt=wt<2?-1:1,zt=Qt.rect[wt]+Wt*(Qt.walls[wt]-.8)/2,$t=Qt.at[Gt]+(Gt<2?-.05:.05);Ct.scale.x=Qt.walls[wt]+.8,Ct.rotation.y=wt%2?Math.PI/2:0,Ct.position.set(wt%2?$t:zt,e/2,wt%2?zt:$t),Ct.visible=!0}let At=Qt.id==="jadalnia"&&Qt.near[3];for(let wt of Cr)wt.visible=At;let Et=$a();Et.forEach(wt=>wt.layers.set(1)),f.render(d,bt),Et.size&&Hh(Et),Et.forEach(wt=>wt.layers.set(0));for(let wt of dt)wt.visible=!0;f.clippingPlanes=[],f.render(Ar,bt);for(let wt of Rr)wt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=J},vn=new xh(bt,f.domElement);vn.enabled=a,vn.enablePan=!1,vn.minPolarAngle=.02,vn.maxPolarAngle=Math.PI/2.6,vn.addEventListener("change",Ut);let q=()=>{vn.maxPolarAngle=yt?Rn.degToRad(99):Qt?Rn.degToRad(84):Math.PI/2.6,vn.minDistance=Qt?Ot*.35:0,vn.maxDistance=Qt?Ot*1.4:1/0},St=()=>{let J=new Ws().setFromVector3(bt.position.clone().sub(vn.target));return{t:vn.target.clone(),r:J.radius,el:90-J.phi*Rn.RAD2DEG,az:J.theta*Rn.RAD2DEG}},Ht=(J,dt=!0)=>{cancelAnimationFrame($e),$e=0;let xt=St(),At=ee,Et=J?1:0,wt=Qt;Qt=J?{id:J,...Ih(J)}:null,Lt=!1,Pt();let Gt={t:Dt.clone(),r:Ot,el:J?Jt:n,az:J?_i.find($t=>$t.id===J).view??xt.az:s};Gt.az=xt.az+((Gt.az-xt.az+540)%360+360)%360-180,Qt??=wt,jt.forEach($t=>{$t.visible=!J&&!yt});let Ct=performance.now(),Wt=Rn.lerp,zt=$t=>{let te=dt?Math.min(1,Math.max(0,$t-Ct)/650):1,re=te*te*(3-2*te);if(Dt.lerpVectors(xt.t,Gt.t,re),Ot=Wt(xt.r,Gt.r,re),ee=Wt(At,Et,re),Zt(Wt(xt.el,Gt.el,re),Wt(xt.az,Gt.az,re)),te<1){vn.enabled=!1,$e=requestAnimationFrame(zt),Za();return}$e=0,J||(Qt=null),vn.target.copy(Dt),q(),vn.enabled=a,vn.update(),Ut()};zt(Ct)},It=0,Lt=!1;vn.addEventListener("start",()=>{Lt=!0});let se=()=>{let J=i.clientWidth,dt=i.clientHeight;!J||!dt||(f.setSize(J,dt),bt.aspect=J/dt,bt.updateProjectionMatrix(),!Lt&&!$e&&(Pt(),vn.target.copy(Dt),q(),vn.update()),Ut())},ue=t0({wash:m,oak:G,wallHeight:e}),ne=u===void 0?null:$m(p,e),ae={},_e={},Se=new Map,ke=null,xe=null,Fe=!0;ne&&(ne.cover(p),ne.cover(ue.group),Object.assign(st.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let un=new oe(10335452),an=new oe(16777215),sn=new oe(14673646),kn=new oe(15791615),ge=()=>{let{azimuth:J,elevation:dt,weather:xt}=ke,At=Hm(dt,xt),Et=ne.uniforms;Fe&&(xe=Xm(ae,_e),ne.fill(xe),Fe=!1);let wt=kn.clone().lerp(sn,xt.clouds);if(Et.uDark.value.copy(un).lerp(an,At.dusk*.6).multiplyScalar(.33),Et.uDayIn.value.copy(wt).multiplyScalar(At.day*.78),Et.uDayOut.value.copy(un).multiplyScalar(.263*(1-At.dusk)).add(wt.multiplyScalar(At.day)),gt.intensity=1.9,gt.color.set(16777215),ut.intensity=.75,Vt.emissiveIntensity=.32*(.35+.65*At.day),dt>-.6){let[Gt,Ct,Wt]=zm(J,Math.max(dt,.5),u);st.position.set(l?-Gt:Gt,Ct,Wt).multiplyScalar(1700),st.color.set(16774114).lerp(new oe(16751698),At.warm**2),st.intensity=2.3*At.direct}else st.position.set(-600,1400,700),st.color.set(11453678),st.intensity=.22*(1-At.dusk);for(let[Gt,Ct]of Se){let Wt=_i.find($t=>$t.id===Gt),zt=.33+.78*At.day*qm(xe,Wt.rect);if(Math.abs((g[Gt]??1)-zt)>.02){g[Gt]=zt;for(let $t of Ct.values())$t()}}},Ln=(J,dt,xt)=>{ne&&(Se.has(J)||Se.set(J,new Map),Se.get(J).set(dt,xt)),xt()},Ze={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},Pi=()=>{if(ke)return ge();let J=yt&&Mt;gt.intensity=J?.5:1.9,gt.color.set(J?10335452:16777215),st.intensity=J?.22:1.15,st.color.set(J?11453678:16774374),ut.intensity=J?.1:.75},Hn=J=>{J!==yt&&(Qt&&Ht(null,!1),yt=J,J?p.add(ue.group):p.remove(ue.group),jt.forEach(dt=>{dt.visible=!J}),m.uniforms.uOutside.value=J?1:0,_t(),Pi(),Lt=!1,se())},rr=new ResizeObserver(se);rr.observe(i);let Si=new wa,Ii=null,We=0,Mn=Um();return f.domElement.addEventListener("pointerdown",J=>{Ii=[J.clientX,J.clientY],We=J.timeStamp}),f.domElement.addEventListener("pointerup",J=>{if(!Ii||Math.hypot(J.clientX-Ii[0],J.clientY-Ii[1])>6||$e)return;let dt=f.domElement.getBoundingClientRect(),xt=([zt,$t])=>Si.setFromCamera(new Ft((J.clientX+zt-dt.left)/dt.width*2-1,1-(J.clientY+$t-dt.top)/dt.height*2),bt);Qt&&Do();let At=Qt?$a():null,Et=zt=>{if(At.has(zt))return!0;for(;zt;zt=zt.parent)if(Lo(zt))return!0;return!1},wt=zt=>{for(;zt;zt=zt.parent)if(!zt.visible)return!1;return!0},Gt=zt=>Si.intersectObjects(zt,!0).find($t=>!$t.object.isSprite&&wt($t.object)&&(!Qt||In.every(te=>te.distanceToPoint($t.point)>=0)&&!Et($t.object)));xt([0,0]);let Ct=Gt(p.children);if(Ct&&h&&!yt&&!Qt&&J.timeStamp-We<500){let zt=Ct.point.clone();Ct.face&&zt.addScaledVector(Ct.face.normal.clone().transformDirection(Ct.object.matrixWorld),20),p.worldToLocal(zt);let $t=Pf(zt.x,zt.z);$t&&h($t);return}let Wt=Va(Ct?.object);if(!Wt||Wt[0]==="surface"){let zt=[];p.traverse($t=>{Nm($t.userData.tap)&&zt.push($t)});for(let $t of Dm){xt($t);let te=Gt(zt);if(te&&Va(Gt(p.children)?.object)===Va(te.object)){Wt=Va(te.object);break}}}if(Qt&&J.isPrimary&&!Ct&&!Wt){xt([0,0]);let zt=p.worldToLocal(Si.ray.origin.clone()),$t=p.worldToLocal(Si.ray.at(1,new lt)).sub(zt);if(!n0([zt.x,zt.z,zt.y],[$t.x,$t.z,$t.y],Qt.at,Qt.walls.map(te=>!te&&e0.includes(Qt.id)),e)){Mn(J.clientX,J.clientY,J.timeStamp)&&h?.(null);return}}Mn(),Wt&&c?.(...Wt)}),f.domElement.addEventListener("dblclick",()=>{Lt=!1,se()}),{set(J,dt){if(he.get(J)?.(dt),_t(),ne&&!J.startsWith("okno:")){let xt=J.startsWith("roleta:"),At=Mr.find(Et=>Et.id===J);xt?ae[J.slice(7)]=dt:_e[J]=Math.min(1,.015*((At??Ks).glass??0)+(At?dt/60:dt)),Fe=!0,ke&&!It&&(It=requestAnimationFrame(()=>{It=0,Pi(),Ut()}))}Ut()},setNature(J){ne&&(ke=J,Pi(),Ut())},setRoomLight(J,dt,xt=[255,253,250],At=1){let Et=W.get(J)?.material;if(!Et)return;Et.emissive.setRGB(xt[0]/255,xt[1]/255,xt[2]/255,pe),Et.emissiveMap=Et.map;let wt=dt?.25+.55*At:0;Et.emissiveIntensity=wt*(wh.includes(J)?.08:1);let Gt={wc:D.setPlafon,spizarnia:it.setCeiling,lazienka:k.setCeiling,wiatrolap:j.setCeiling,garderoba:z.setCeiling,salon:ot.setCeiling,pokoj_pd:et.setCeiling,pokoj_pn:N.setCeiling}[J];Gt&&Ln(J,"sufit",()=>Gt(dt,xt,At)),Ut()},setLamp(J,dt,xt,At){let Et={lustro_wc:D.setLamp,panele_pn:N.setTiles,pasek_pd:et.setStrip}[J]??(pm.includes(J)&&((...wt)=>rt.setLamp(J,...wt)));i0.includes(J)?ot.setLamp(J,dt,xt,At):J==="pasek_pd"?(Et(dt,xt,At),Ln("pokoj_pd",J,et.adapt)):Et&&Ln(Ze[J],J,()=>Et(dt,xt,At)),Ut()},setPicture(J,dt){et.setPicture(J,dt),Ut()},setOutside:Hn,zoomTo(J){yt||Ht(J)},setNight(J){J!==Mt&&(Mt=J,Pi(),Ut())},setOutdoor(J,dt,xt,At){(Zi.some(Et=>Et.id===J)?pt:ue).set(J,dt,xt,At),Ut()},setLeds(J,dt){i0.includes(J)?ot.setLeds(J,dt):(J==="pasek_pd"?et:ue).setLeds(dt),Ut()},setTv(J,dt){ot.setTv(J,dt),Ut()},setAquarium(J,dt){ot.setAquarium(J,dt),Ut()},setTime(J,dt){for(let xt of[ot,N,et,rt])xt.setTime(J,dt);Ut()},setSeason(J){ue.setSeason(J),ot.setSeason(J),Ut()},dispose(){rr.disconnect(),cancelAnimationFrame(Nt),cancelAnimationFrame(It),cancelAnimationFrame($e),vn.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var Kb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Lh=[...Mr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:Ks.id,key:Ks.id,kind:"door",open:.25,idle:.25},...qn.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:Kb(i.z1-i.z0),idle:0})))],Dh=qn.map(i=>i.id);function o0(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function a0(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function l0(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function c0(i,t){return t[i?.season]?.state==="on"}function Is(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function h0(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Nh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var Uh=i=>i?`"${i}" `:"";function u0(i,t=""){if(typeof i!="boolean")throw new TypeError(Uh(t)+"expected boolean, got type="+typeof i);return i}function If(i,t=""){if(typeof i!="number")throw new TypeError(Uh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(Uh(t)+"expected integer >= 0, got "+i);return i}function vi(i,t,e=""){if(Nh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&If(t,"length");let n=Nh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=Uh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Oh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var er=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Jb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Qb(i){for(let t=0;t<i.length;t++)i[t]=Jb(i[t]);return i}var Fh=er?i=>i:Qb;function Er(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function f0(i,t){if(i=vi(i),t=vi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function Lf(i,t,e=0){for(let n=e;n<i.length;n++)if(Nh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function t2(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var d0=(i,t)=>{function e(n,...s){if(vi(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];vi(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=g0(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||Lf(s,!1,o),i.withAAD&&s[o]!==void 0&&vi(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");vi(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=t2(c),vi(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(vi(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function p0(i,t,e=!0){if(If(i,"expectedLength"),u0(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(vi(t,i,"output"),e&&!m0(t))throw new Error("invalid output, must be aligned");return t}function m0(i){return i.byteOffset%4===0}function g0(i){vi(i);let t=new Uint8Array(i.length);return t.set(i),t}function Ke(i,t){return i<<t|i>>>32-t}function Df(i,t,e,n,s){let r=p0(i,t,!1);if(t&&(Er(r,e)||Er(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Er(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var x0=4194304,bi=1/4194304,n2=1/4294967296;function _0(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*bi),i[t+r]=o-e*x0}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*bi),i[t]=s-e*x0;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function i2(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,_0(i,12)}function Nf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],d=i[10],p=i[11],v=i[12],m=i[13],g=i[14],y=i[15],T=i[16],_=i[17],E=20*h,w=20*u,x=20*f,S=20*d,$=20*p,b=20*m,A=20*g,D=20*y,C=20*T,P=20*_;for(let B=0;B<e;B+=8){let V=t[B],F=t[B+1],H=t[B+2],I=t[B+3],W=t[B+4],rt=t[B+5],N=t[B+6],et=t[B+7];n+=V&4194303,s+=(V>>>22|F<<10)&4194303,r+=(F>>>12|H<<20)&4194303,o+=H>>>2&4194303,l+=(H>>>24|I<<8)&4194303,a+=I>>>14|262144;let k=W&4194303,j=(W>>>22|rt<<10)&4194303,z=(rt>>>12|N<<20)&4194303,it=N>>>2&4194303,ot=(N>>>24|et<<8)&4194303,pt=et>>>14|262144,_t=n*v+s*P+r*C+o*D+l*A+a*b+k*c+j*$+z*S+it*x+ot*w+pt*E,vt=n*m+s*v+r*P+o*C+l*D+a*A+k*h+j*c+z*$+it*S+ot*x+pt*w,Rt=n*g+s*m+r*v+o*P+l*C+a*D+k*u+j*h+z*c+it*$+ot*S+pt*x,ht=n*y+s*g+r*m+o*v+l*P+a*C+k*f+j*u+z*h+it*c+ot*$+pt*S,G=n*T+s*y+r*g+o*m+l*v+a*P+k*d+j*f+z*u+it*h+ot*c+pt*$,O=n*_+s*T+r*y+o*g+l*m+a*v+k*p+j*d+z*f+it*u+ot*h+pt*c,L=_t*bi|0,U=vt*bi|0,Z=Rt*bi|0,Q=ht*bi|0,tt=G*bi|0,mt=O*bi|0,Tt=(_t&4194303)+mt*20,ft=(vt&4194303)+L,Y=(Rt&4194303)+U,qt=(ht&4194303)+Z,Vt=(G&4194303)+Q,Xt=(O&4194303)+tt;n=(Tt&4194303)+(Xt>>>22)*20,s=(ft&4194303)+(Tt>>>22),r=(Y&4194303)+(ft>>>22),o=(qt&4194303)+(Y>>>22),l=(Vt&4194303)+(qt>>>22),a=(Xt&4194303)+(Vt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Bh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,d=20*a,p=20*c,v=20*h,m=20*u,g=i[0]+(t&4194303),y=i[1]+((t>>>22|e<<10)&4194303),T=i[2]+((e>>>12|n<<20)&4194303),_=i[3]+(n>>>2&4194303),E=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+y*m+T*v+_*p+E*d+w*f,S=g*l+y*o+T*m+_*v+E*p+w*d,$=g*a+y*l+T*o+_*m+E*v+w*p,b=g*c+y*a+T*l+_*o+E*m+w*v,A=g*h+y*c+T*a+_*l+E*o+w*m,D=g*u+y*h+T*c+_*a+E*l+w*o,C=x*bi|0,P=S*bi|0,B=$*bi|0,V=b*bi|0,F=A*bi|0,H=D*bi|0,I=(x&4194303)+H*20,W=(S&4194303)+C,rt=($&4194303)+P,N=(b&4194303)+B,et=(A&4194303)+V,k=(D&4194303)+F;i[0]=(I&4194303)+(k>>>22)*20,i[1]=(W&4194303)+(I>>>22),i[2]=(rt&4194303)+(W>>>22),i[3]=(N&4194303)+(rt>>>22),i[4]=(et&4194303)+(N>>>22),i[5]=(k&4194303)+(et>>>22)}function Uf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&i2(i)}function y0(i,t,e,n){_0(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let d=o+u;u=d>>>22,d&=4194303;let p=l+u;u=p>>>22,p&=4194303;let v=a+u;u=v>>>22,v&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,y=~g;s=s&y|h&g,r=r&y|f&g,o=o&y|d&g,l=l&y|p&g,a=a&y|v&g,c=c&y|m&g;let T=0;for(let _=0;_<4;_++){T=(_===0?(s|r<<22)>>>0:_===1?(r>>>10|o<<12)>>>0:_===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[_]+Math.floor(T*n2);let w=T|0;e[n+_*4]=w,e[n+_*4+1]=w>>>8,e[n+_*4+2]=w>>>16,e[n+_*4+3]=w>>>24}}function Xa(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],d=t[3],p=t[4],v=t[5],m=t[6],g=t[7],y=s,T=e[0],_=e[1],E=e[2],w=o,x=l,S=a,$=c,b=h,A=u,D=f,C=d,P=p,B=v,V=m,F=g,H=y,I=T,W=_,rt=E;for(let et=0;et<r;et+=2)w=w+b|0,H=Ke(H^w,16),P=P+H|0,b=Ke(b^P,12),w=w+b|0,H=Ke(H^w,8),P=P+H|0,b=Ke(b^P,7),x=x+A|0,I=Ke(I^x,16),B=B+I|0,A=Ke(A^B,12),x=x+A|0,I=Ke(I^x,8),B=B+I|0,A=Ke(A^B,7),S=S+D|0,W=Ke(W^S,16),V=V+W|0,D=Ke(D^V,12),S=S+D|0,W=Ke(W^S,8),V=V+W|0,D=Ke(D^V,7),$=$+C|0,rt=Ke(rt^$,16),F=F+rt|0,C=Ke(C^F,12),$=$+C|0,rt=Ke(rt^$,8),F=F+rt|0,C=Ke(C^F,7),w=w+A|0,rt=Ke(rt^w,16),V=V+rt|0,A=Ke(A^V,12),w=w+A|0,rt=Ke(rt^w,8),V=V+rt|0,A=Ke(A^V,7),x=x+D|0,H=Ke(H^x,16),F=F+H|0,D=Ke(D^F,12),x=x+D|0,H=Ke(H^x,8),F=F+H|0,D=Ke(D^F,7),S=S+C|0,I=Ke(I^S,16),P=P+I|0,C=Ke(C^P,12),S=S+C|0,I=Ke(I^S,8),P=P+I|0,C=Ke(C^P,7),$=$+b|0,W=Ke(W^$,16),B=B+W|0,b=Ke(b^B,12),$=$+b|0,W=Ke(W^$,8),B=B+W|0,b=Ke(b^B,7);let N=0;n[N++]=o+w|0,n[N++]=l+x|0,n[N++]=a+S|0,n[N++]=c+$|0,n[N++]=h+b|0,n[N++]=u+A|0,n[N++]=f+D|0,n[N++]=d+C|0,n[N++]=p+P|0,n[N++]=v+B|0,n[N++]=m+V|0,n[N++]=g+F|0,n[N++]=y+H|0,n[N++]=T+I|0,n[N++]=_+W|0,n[N++]=E+rt|0}var Ls=Uint32Array.of(1634760805,857760878,2036477234,1797285236),fi=new Uint32Array(8),Ki=new Uint32Array(3),nr=new Uint32Array(4),s2=nr.subarray(1),ir=new Uint8Array(64),hn=new Uint32Array(ir.buffer),R0=new Uint8Array(4096),v0=new Int32Array(R0.buffer),Ds=new Float64Array(18),Tr=new Uint32Array(4),Of=new Uint8Array(16);function Pn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var r2=4294967294*64;function b0(i){if(i>r2)throw new Error("arx: counter overflow")}function S0(i,t,e){i.length!==32&&vi(i,32,"arx key");for(let n=0;n<8;n++)fi[n]=Pn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)nr[n]=Pn(t,n*4);Xa(Ls,fi,s2,hn,nr[0]),fi[0]=hn[0]-Ls[0]|0,fi[1]=hn[1]-Ls[1]|0,fi[2]=hn[2]-Ls[2]|0,fi[3]=hn[3]-Ls[3]|0,fi[4]=hn[12]-nr[0]|0,fi[5]=hn[13]-nr[1]|0,fi[6]=hn[14]-nr[2]|0,fi[7]=hn[15]-nr[3]|0,Ki[0]=0,Ki[1]=Pn(t,16),Ki[2]=Pn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Ki[0]=Pn(t,0),Ki[1]=Pn(t,4),Ki[2]=Pn(t,8)}}function M0(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(er&&((i.byteOffset|t.byteOffset)&3)===0){let o=Oh(i),l=Oh(t),a=n/4;for(let c=0;c<a;c+=16,s++){Xa(Ls,fi,Ki,hn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^hn[h]}}else for(let o=0;o<n;o+=64,s++){Xa(Ls,fi,Ki,hn,s),er||Fh(hn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^ir[l]}let r=e-n;if(r>0){Xa(Ls,fi,Ki,hn,s),er||Fh(hn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^ir[o]}}function w0(i){let t=i.length,e=0;if(t>=128&&er){let r=t-t%32;if((i.byteOffset&3)===0)Nf(Ds,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);R0.set(i.subarray(e,e+o)),Nf(Ds,v0,o>>>2),e+=o}v0.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Bh(Ds,Pn(i,e),Pn(i,e+4),Pn(i,e+8),Pn(i,e+12));let s=t-n;if(s>0){hn.fill(0,0,4);for(let r=0;r<s;r++)ir[r]=i[n+r];Bh(Ds,Pn(ir,0),Pn(ir,4),Pn(ir,8),Pn(ir,12))}}function E0(i,t,e,n,s){let r=t?t.length:0,o=er&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Tr[l]=Pn(s,16+l*4)>>>0;Uf(Ds,Pn(s,0),Pn(s,4),Pn(s,8),Pn(s,12),o)}else Xa(Ls,fi,Ki,hn,0),Tr[0]=hn[4],Tr[1]=hn[5],Tr[2]=hn[6],Tr[3]=hn[7],Uf(Ds,hn[0]|0,hn[1]|0,hn[2]|0,hn[3]|0,o);r>0&&w0(t),i.length>0&&w0(i),Bh(Ds,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),y0(Ds,Tr,e,n)}function T0(i){fi.fill(0),Ki.fill(0),nr.fill(0),hn.fill(0),Ds.fill(0),Tr.fill(0),i&&Of.fill(0)}function A0(i){return i===void 0?void 0:vi(i,void 0,"AAD").subarray(0,i.length)}function o2(i){return(t,e,n,...s)=>(Lf(s,!0),{encrypt(r,o){let l=A0(n),a=r.length;b0(a);let c=Df(a+16,o,t,e,l),h=c.subarray(0,a);try{S0(t,e,i);let u=r;return o&&Er(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),M0(u,h),E0(h,l,c,a),c}finally{T0(!1)}},decrypt(r,o){let l=A0(n),a=r.length-16;b0(a);let c=Df(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(S0(t,e,i),E0(h,l,Of,0),!f0(u,Of))throw new Error("invalid tag");let f=h;return o&&Er(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),M0(f,c),c}finally{T0(!0)}}})}var C0=d0({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},o2(!0));var P0=24,a2=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function I0(i,t){let e=new Uint8Array(i),n=t?C0(a2(t),e.subarray(0,P0)).decrypt(e.subarray(P0)):e;return JSON.parse(new TextDecoder().decode(n))}function L0(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var l2=100,c2=6e3;function D0(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},l2)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<c2||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var h2={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},u2=500,f2=700,d2=5*6e4,U0=1e3,p2={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},m2={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},g2={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},Ro=i=>typeof i=="string"?{entity:i}:i,x2=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},N0=i=>String(i??"–").replace(".",","),ms=i=>!i||i.state==="unavailable"||i.state==="unknown",zh=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function qa(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},u2))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function Ji({entity:i,icon:t},e){let[n,s]=h2[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var _2=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,y2=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),v2=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function b2(i,t,e,n=96){let s=i.map(d=>[(d.lu??d.lc)*1e3,parseFloat(d.s)]).filter(d=>Number.isFinite(d[1])&&Number.isFinite(d[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let d=0;d<n;d++){let p=t+(e-t)*(d+1)/n,v=0,m=0;for(;o<s.length&&s[o][0]<=p;)l=s[o++][1],v+=l,m++;r.push(m?v/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((d,p)=>[p/(n-1),(d-u)/(f-u)])}}function Ff(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,A,D,C={})=>D.appendChild(Object.assign(document.createElement(b),{className:A},C)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),d=a("div","list",c);f.setAttribute("aria-label","Zamknij");let p=null,v=null,m=[],g=null,y=0,T=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{T(),r?.()},l.onclick=b=>{b.target===l&&T()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{y=Date.now()});let _=({entity:b,name:A})=>A||v?.states[b]?.attributes?.friendly_name||b,E=ms,w=(b,A,D)=>qa(b,D,()=>e(A)),x=(b,A)=>{let D=a("div",`choice wide ${b}`,d),C=A&&a("small","",D,{textContent:A}),P=a("div","row",D),B=null,V=0,F,H=[];return{set(I,W,rt,N=!1){D.hidden=!I?.length,C&&(C.hidden=D.hidden);let et=JSON.stringify(I);et!==F&&(F=et,P.replaceChildren(),H=(I||[]).map(j=>{let z=a("button","option",P,{type:"button"});return j.icon&&Ji({icon:j.icon},z),a("span","",z,{textContent:j.name}),z.onclick=()=>{B=j.value,V=Date.now()+4e3,k(),z.send(j.value)},z}));let k=()=>H.forEach((j,z)=>{let it=I[z].value===(B??W);j.classList.toggle("on",it),j.setAttribute("aria-pressed",it)});(B===W||Date.now()>V)&&(B=null),H.forEach(j=>{j.disabled=N,j.send=rt}),k()}}},S={chip(b){let A=a("button","chip",d,{type:"button"});Ji(b,A);let D=a("span","",A);w(A,b.entity,()=>e(b.entity));let C=()=>{let P=v?.states[b.entity];D.textContent=E(P)?`${_(b)}: niedostępne`:`${P.state} ${P.attributes?.unit_of_measurement??""}`.trim(),A.title=_(b)};return b.graph?[{draw:C},S.graph(b)]:{draw:C}},graph(b){let A=a("button","tile wide graph",d,{type:"button"}),D=a("div","top",A),C=a("span","name",D),P=a("span","value",D),B=A.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));B.setAttribute("viewBox","0 0 300 70"),B.setAttribute("preserveAspectRatio","none");let[V,F]=["fill","line"].map(rt=>{let N=document.createElementNS("http://www.w3.org/2000/svg","path");return N.setAttribute("class",rt),B.appendChild(N),N});w(A,b.entity,()=>e(b.entity));let H=!0,I=async()=>{let rt=Date.now(),N=rt-24*36e5;try{let et=(await s(b.entity,new Date(N),new Date(rt)))?.[b.entity]||[],k=b2(et,N,rt);if(!H)return;if(!k){P.textContent="brak danych";return}let j=k.points.map(([z,it],ot)=>`${ot?"L":"M"}${(z*300).toFixed(1)} ${(68-it*64).toFixed(1)}`).join("");F.setAttribute("d",j),V.setAttribute("d",j+"L300 70L0 70Z"),P.textContent=`${k.low.toFixed(1)}–${k.high.toFixed(1)} ${v?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{H&&(P.textContent="brak historii")}};I();let W=setInterval(I,d2);return{draw(){C.textContent=`${_(b)}, 24 h`},stop(){H=!1,clearInterval(W)}}},info(b){let A=a("button",`tile${b.wide?" wide":""}`,d,{type:"button"});Ji(b,A);let D=a("span","name",A),C=a("span","value",A);return w(A,b.entity,()=>e(b.entity)),{draw(){let P=v?.states[b.entity];D.textContent=_(b),A.classList.toggle("on",P?.state==="on"),C.textContent=E(P)?"niedostępne":P.state==="on"?"wł.":P.state==="off"?"wył.":P.state}}},switch(b){let A=a("button",`tile${b.wide?" wide":""}`,d,{type:"button"});Ji(b,A);let D=a("span","name",A),C=a("span","value",A);w(A,b.entity,()=>{E(v?.states[b.entity])||t(b.entity)});let P=b.timer&&a("div","timer wide",d),B=P&&a("i","",P),V=P&&a("span","",P),F=()=>{if(!P)return;let H=v?.states[b.timer],I=_2(H,Date.now()),W=v2(H?.attributes?.duration);P.hidden=v?.states[b.entity]?.state!=="on"||!I,V.textContent=`${_(b)}: zostało ${y2(I)}`,B.style.width=`${W?Math.min(100,I/W*100):0}%`};return{tick:F,draw(){let H=v?.states[b.entity],I=H?.state==="on",W=H?.attributes?.brightness;D.textContent=_(b),A.classList.toggle("on",I),A.disabled=E(H),C.textContent=E(H)?"niedostępne":I?W?`${Math.round(W/2.55)}%`:"wł.":"wył.",F()}}},slider(b){let A=a("div",`tile slider${b.wide?" wide":""}`,d),D=a("i","",A),C=a("span","name",A),P=a("span","value",A),B=a("input","",A,{type:"range",min:0,max:100,step:1}),V=a("button","power",A,{type:"button"});Ji(b,V),B.setAttribute("aria-label",_(b)),V.setAttribute("aria-label",`${_(b)}: włącz lub wyłącz`);let F=0,H=W=>{D.style.width=`${W}%`,P.textContent=W?`${W}%`:"wył.",A.classList.toggle("on",W>0)};B.oninput=()=>{F=Date.now()+6e4,H(+B.value)},B.onchange=()=>{F=Date.now()+1500;let W=+B.value;n("light",W?"turn_on":"turn_off",{entity_id:b.entity,...W&&{brightness_pct:W}})},w(V,b.entity,()=>{F=0,t(b.entity)});let I=()=>{let W=v?.states[b.entity];if(C.textContent=_(b),B.disabled=V.disabled=E(W),E(W)){D.style.width=0,P.textContent="niedostępne";return}if(Date.now()<F)return;let rt=W.state==="on"?Math.max(1,Math.round((W.attributes?.brightness??255)/2.55)):0;B.value=rt,H(rt)};return{draw:I,tick:I}},thermostat(b){let A=a("div","tile wide thermostat",d);Ji(b,A);let D=a("button","name",A,{type:"button"}),C=a("span","",D),P=a("small","",D),[B,V,F]=[a("button","step",A,{type:"button",textContent:"−"}),a("span","target",A),a("button","step",A,{type:"button",textContent:"+"})];B.setAttribute("aria-label","Zmniejsz temperaturę"),F.setAttribute("aria-label","Zwiększ temperaturę"),w(D,b.entity,()=>e(b.entity));let H=null,I=null,W=0,rt=et=>{let k=v?.states[b.entity]?.attributes||{},j=k.target_temp_step||.5,z=H??k.temperature;z!=null&&(H=+Math.min(k.max_temp??99,Math.max(k.min_temp??0,z+et*j)).toFixed(2),W=1/0,N(),clearTimeout(I),I=setTimeout(()=>{I=null,W=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:H})},f2))};B.onclick=()=>rt(-1),F.onclick=()=>rt(1);let N=()=>{let et=v?.states[b.entity],k=et?.attributes||{};H!==null&&(Date.now()>W||W!==1/0&&k.temperature===H)&&(H=null),C.textContent=b.modes?"Temperatura":_(b),B.disabled=F.disabled=E(et)||(k.temperature??null)===null,P.textContent=E(et)?"niedostępne":`teraz ${N0(k.current_temperature)} °C, ${et.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[k.hvac_action]||(et.state==="heat"?"nie grzeje":"czeka")}`,V.textContent=`${N0(H??k.temperature)} °C`};return{draw:N,tick:N}},modes(b){let A=S.thermostat(b),D=[["hvac_modes","",p2,"set_hvac_mode","hvac_mode"],["preset_modes","Program",m2,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",g2,"set_fan_mode","fan_mode"]].map(([P,B,V,F,H])=>({row:x(P,B),key:P,names:V,service:F,field:H})),C=()=>{A.draw();let P=v?.states[b.entity],B=P?.attributes||{};for(let{row:V,key:F,names:H,service:I,field:W}of D)V.set((B[F]||[]).map(rt=>({value:rt,name:H[rt]||rt})),W==="hvac_mode"?P?.state:B[W],rt=>n("climate",I,{entity_id:b.entity,[W]:rt}),E(P))};return{draw:C,tick:C}},cover(b){let A=a("div","tile slider wide cover",d),D=a("i","",A),C=a("span","name",A,{textContent:"Otwarcie"}),P=a("span","value",A),B=a("input","",A,{type:"range",min:0,max:100,step:5});B.setAttribute("aria-label",`${_(b)}: otwarcie`);let V=a("div","row wide",d),F=0,H=(N,et)=>n("cover",N,{entity_id:b.entity,...et}),I=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([N,et])=>a("button","option",V,{type:"button",textContent:N,onclick:()=>{F=0,H(et)}})),W=N=>{D.style.width=`${N}%`,P.textContent=N?`${N}%`:"zamknięta"};B.oninput=()=>{F=Date.now()+6e4,W(+B.value)},B.onchange=()=>{F=Date.now()+2e3,H("set_cover_position",{position:+B.value})};let rt=()=>{let N=v?.states[b.entity];if(B.disabled=E(N),I.forEach(k=>{k.disabled=E(N)}),C.textContent=zh(N)||"Otwarcie",E(N)){D.style.width=0,P.textContent="niedostępna";return}if(Date.now()<F)return;let et=N.attributes?.current_position??(N.state==="closed"?0:100);B.value=et,W(et)};return{draw:rt,tick:rt}},gate(b){let A=a("button","confirm wide",d,{type:"button"}),D=a("i","",A),C=a("span","",A),P=a("button","option wide",d,{type:"button",textContent:"Stop"}),B=!b.entity.startsWith("cover."),V=null,F=0,H=()=>{let N=v?.states[b.entity];V=null,A.classList.remove("go"),!E(N)&&(B?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",N.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),F=Date.now()+2500,rt())},I=()=>{clearTimeout(V),V=null,A.classList.remove("go")},W=()=>{A.disabled||V||(A.classList.add("go"),V=setTimeout(H,U0))};A.addEventListener("pointerdown",W),A.addEventListener("contextmenu",N=>N.preventDefault()),A.addEventListener("keydown",N=>{(N.key===" "||N.key==="Enter")&&(N.preventDefault(),N.repeat||W())});for(let N of["pointerup","pointerleave","pointercancel","keyup","blur"])A.addEventListener(N,I);P.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let rt=()=>{let N=v?.states[b.entity],et=zh(N);P.hidden=B||!et,A.disabled=E(N)||!!et||Date.now()<F,C.textContent=E(N)?"Niedostępna":et?et[0].toUpperCase()+et.slice(1):Date.now()<F?"Wysłano":`Przytrzymaj, aby ${B||N.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:rt,tick:rt,stop:I}},ventilation(b){let A=I=>v?.states[I],D=I=>A(I)?.state==="on",C=(I,W=1)=>{let rt=A(I);return E(rt)?"–":`${Number.isFinite(+rt.state)?(+rt.state).toFixed(W).replace(".",","):rt.state} ${rt.attributes?.unit_of_measurement??""}`.trim()},P=a("div","row wide vent",d),B=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([I])=>b[I]).map(([I,W,rt])=>{let N=a("button","option",P,{type:"button"}),et=a("span","mark",N),k=a("span","",N),j;return w(N,b[I],()=>t(b[I])),()=>{let z=D(b[I]),it=I==="winter";N.disabled=E(A(b[I])),N.classList.toggle("on",z||it),N.classList.toggle("off",I==="power"&&!z);let ot=it&&!z?"mdi:weather-sunny":rt;ot!==j&&(j=ot,et.replaceChildren(),Ji({icon:ot},et)),k.textContent=it&&!z?"Lato":W}}),V=a("div","flow wide",d);V.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let F=(I,W)=>{V.querySelector(`[data-k=${I}]`).textContent=W},H=x("vent","");return{draw(){B.forEach(I=>I());for(let I of["outdoor","extract","supply","exhaust"])F(I,C(b[I]));for(let I of["supply","extract"])F(`${I}_flow`,`${C(b[`${I}_flow`],0)}${b[`${I}_speed`]?` · ${C(b[`${I}_speed`],0)}`:""}`);F("consumption",E(A(b.consumption))?"":`pobiera ${C(b.consumption,0)}`),F("recovered",`odzysk ${C(b.recovered,0)}`),F("efficiency",`sprawność ${C(b.efficiency)}`);for(let I of["bypass_open","frost"]){let W=A(b[I])?.state;V.querySelector(`[data-f=${I}]`).classList.toggle("lit",W==="on"||W==="1")}V.classList.toggle("run",b.running?D(b.running):D(b.power)),H.set((b.modes||[]).map(I=>typeof I=="string"?{value:I,name:I}:{value:I.option,name:I.name||I.option,icon:I.icon}),A(b.mode)?.state,I=>n("select","select_option",{entity_id:b.mode,option:I}),E(A(b.mode)))}}}},$=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){T(),p=b,d.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(Ro).flatMap(A=>S[x2(A)](A)),l.hidden=!1,c.scrollTop=0,y=Date.now(),$(),g=setInterval(()=>{m.forEach(A=>A.tick?.()),p.auto_close&&Date.now()-y>p.auto_close*1e3&&T()},1e3)},update(b){v=b,$()},hide:T,height:()=>l.hidden?0:c.offsetHeight+14}}var O0=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${U0}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var Co=86,Po=99,F0=Po*.75,S2=56,B0=4,z0="43,2 84,26 84,73 43,97 2,73 2,26",M2={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},zf=i=>i.entity?.split(".")[0],Bf=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function w2(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var k0=(i,t)=>[...i.slice(0,B0),t,...i.slice(B0)],kf=(i,t)=>i.master?Is(i,t):t[i.entity]?.state==="on",Hf=i=>!ms(i)&&i.state!=="closed",E2=i=>i?.attributes?.current_position??(Hf(i)?100:0);function H0(i,t){let e=t[i.entity],n=e?.attributes||{},s=zf(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||M2[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(ms(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=Hf(e),a=zh(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=E2(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:Bf(n.current_temperature),sub:l?"wył.":`cel ${Bf(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":kf(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var T2=(i,t)=>(i||[]).map(Ro).filter(e=>{let n=t[e.entity];return!ms(n)&&!["off","closed"].includes(n.state)});function A2(i,t){let e=T2(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=H0({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function R2(i,t){let e=(i.items||[]).map(Ro),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:ms(a)?"":a.state}}let s=a=>e.filter(c=>zf(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>Hf(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:Bf(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>kf(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function G0(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(B,V,F)=>F.appendChild(Object.assign(document.createElement(B),{className:V})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},d=null,p=null,v=null,m=[],g=null,y=0,T=t.groups||[],_=()=>(t.rooms?.[d]||[]).map(Ro),E=B=>({view:()=>H0(B,f),item:B,hold:()=>s(B.entity),tap:()=>{let V=zf(B);["cover","climate"].includes(V)||B.hold?(v=B,r(B),$()):["light","switch","input_boolean","script"].includes(V)?ms(f[B.entity])||e(B):s(B.entity)}}),w=B=>()=>{p=B,S(),D(!0)},x=()=>{if(!p)return[{nav:!0,view:()=>A2(t.alerts,f),tap:w("home")}];if(p==="home"){let F=d?_():[],H=F.length?F.map(E):T.map(I=>({view:()=>R2(I,f),tap:I.popup?()=>{C(),l(I.popup)}:w(I)}));return k0(H,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:w(null)})}let B=p.items.map(Ro).map(F=>({...p.hold&&{hold:!0},...F})),V=[];return p.all&&V.push(E({entity:p.all,name:"Wszystkie",all:!0})),p.off&&V.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let F=B.filter(H=>kf(H,f));F.length&&n(F)}}),k0([...V,...B.map(E)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:w("home")})},S=()=>{v&&(v=null,o())},$=()=>m.forEach(B=>B.node.classList.toggle("sel",!!v&&B.item?.entity===v.entity)),b=()=>{let B=i.getBoundingClientRect(),V=B.width<700,F=w2(m.length),I=(F.at(-1)?.[1]??0)*F0+Po,W=(a(!!p)||2)+16,rt=B.height-12-(V?y||(p?S2:0):0),N=Math.max(.6,Math.min(1,(rt-W)/I));h.hidden=!p||!V,u.style.transform=`scale(${N})`,u.style.height=`${I}px`,u.style.top=`${rt-I*N}px`,m.forEach((et,k)=>{let[j,z]=p?F[k]:[2,0];et.node.style.left=`${j*Co}px`,et.node.style.top=`${z*F0}px`})},A=()=>{for(let B of m)B.draw()},D=B=>{u.replaceChildren(),m=x().map((V,F)=>{let H=c("button",`cell${V.nav?" nav":""}`,u);H.type="button",B?H.style.animationDelay=`${F*20}ms`:H.style.animation="none",H.innerHTML=`<svg viewBox="0 0 ${Co} ${Po}" aria-hidden="true"><polygon class="face" points="${z0}"/><g class="slats"></g><polygon class="edge" points="${z0}"/></svg><span class="in"></span>`;let I=H.querySelector(".in"),W=H.querySelector(".slats"),rt;return qa(H,V.tap,V.hold),{...V,node:H,draw(){let N=V.view(),et=JSON.stringify(N);if(et===rt)return;rt=et;for(let j of["on","heat","bad","dead"])H.classList.toggle(j,N.tone===j);I.replaceChildren();let k=c("span","top",I);I.classList.toggle("short",!N.sub),N.big?c("b","",k).textContent=N.big:Ji({entity:V.item?.entity,icon:N.icon},k),c("span","label",I).textContent=N.label,N.sub&&(c("small","sub",I).textContent=N.sub),W.innerHTML=N.fill>0?`<rect width="${Co}" height="${Po*N.fill}"/>`+Array.from({length:9},(j,z)=>z*11+8).filter(j=>j<Po*N.fill).map(j=>`<path d="M0 ${j}H${Co}"/>`).join(""):""}}}),A(),$(),b()},C=()=>{p=null,S(),D(!1)};h.onclick=C;let P=new ResizeObserver(b);return P.observe(i),D(!1),{update(B){B?.states!==g&&(g=B?.states,f=g||{},A())},show(B){B!==d&&(d=B,S(),p&&(p="home"),D(!!p))},open(B){let V=T.find(F=>F.name===B);V&&(S(),p=V,D(!0))},dock(B){y=B,B||(v=null),$(),b()},close:C,dispose:()=>P.disconnect()}}var V0=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${Co*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${Co}px;height:${Po}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var C2=(i,t)=>i.normal===void 0||!ms(t[i.entity])&&t[i.entity].state!==String(i.normal),P2=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),W0=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!ms(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>P2(n,s))).sort();function X0(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),Ji(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return qa(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!C2(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var q0=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var Y0=i=>Lh.filter(t=>t.kind===i).map(t=>t.id),I2={rooms:["Pomieszczenie",_i.map(i=>i.id)],doors:["Drzwi",Y0("door")],windows:["Okno",Y0("window")],shutters:["Roleta",Dh],lamps:["Lampa",Sh],outdoor:["Światło zewnętrzne",Ha]},L2=/^[a-z_]+\.[a-z0-9_]+$/,D2=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function $0(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(I2))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function Z0(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")L2.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))D2.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var j0=(i,t)=>i.filter(({entity:e})=>!t[e]);function K0(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,d="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:d})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),d=h.length+u.length;if(f===c)return;c=f,t.hidden=!d,t.textContent=`⚠ Nieznane: ${d}`,d||a();let p=(v,m,g)=>{if(g.length){n("h4","",o,v),n("small","",o,m);for(let[y,T]of g){let _=n("div","problem",o);n("b","",_,y),n("small","",_,T)}}};o.replaceChildren(),p("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(v=>[v.entity,v.where])),p("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(v=>[`${v.kind}: ${v.id}`,v.entity||"bez encji"]))}}}var J0=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var Q0=[255,253,250],tg=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),N2={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},U2=["pasek_pd","pasek_salon","pasek_rtv"],Gf=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=$0(t);this._config=e.config,this._unknown=e.unknown,this._used=Z0(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${O0}${J0}${V0}${q0}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=G0(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=X0(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=Ff(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=Ff(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Ha.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(N2[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=K0(e.querySelector("ha-card"),l);try{this._scene=r0(e.querySelector(".view"),{wallHeight:Math.max(yh,t.wall_height??yh),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(wh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[qn.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:tg(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?I0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(om.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await s0(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=um(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:W0(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Is(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||_i.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Is(n,e)?s(n):void 0,30);for(let r of U2)this._watch(r,!this._outside&&Is(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=D0(e,o=>{r.leds=o&&L0(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Is(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[tg(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?l0(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Q0;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?Ym(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:km(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?j0(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u??Q0,(f?.attributes?.brightness??255)/255)}for(let c of Sh)(!this._live[c]?.leds||!Is(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(Mm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=Ha.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Is(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=c0(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(h0(t.night,e,a.some(Boolean))),this._showView();for(let c of Lh){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,o0(c,h,e[h?.entity]))}for(let c of Dh)this._scene.set(`roleta:${c}`,a0(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",Gf),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
