// różnica: światło pokoju zapalone - zgaszone; node roz.cjs <plik> <niebo> <tag> <pokój> <kąty drzwi>
const { chromium } = require('playwright');(async()=>{const [,,plik,sky,tag,room,gap='15']=process.argv;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:560,height:400}});p.on('pageerror',e=>console.log('BŁĄD',e.message));
await p.goto('file://'+__dirname+'/../../pub/'+plik+'?niebo='+sky);await p.addStyleTag({content:'body>nav,body>p{display:none!important}#card{height:100%!important}'});await p.evaluate(()=>card._scene.ready);
const shots=eval(process.env.SHOTS);
const res=await p.evaluate(async({shots,room,gap})=>{const s=card._scene,{renderer,scene,camera,root,sun}=s.three,T=camera.position.constructor,gl=renderer.getContext(),wait=ms=>new Promise(r=>setTimeout(r,ms)),out=[];
if(gap!=='15')s.set(room,+gap);
const go=([out,az,el,d,x,z,y])=>{const t=root.localToWorld(new T(x,z,y)),A=az*Math.PI/180,E=el*Math.PI/180;camera.position.set(Math.sin(A)*Math.cos(E),Math.sin(E),Math.cos(A)*Math.cos(E)).multiplyScalar(d).add(t);camera.lookAt(t);camera.updateMatrixWorld();renderer.render(scene,camera);const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return{a,w,h}};
for(const q of shots){if(card._outside!==q[0]){card._outside=q[0];card._showView();}
s.setRoomLight(room,false);await wait(350);const A=go(q);s.setRoomLight(room,true,[255,253,250],1);await wait(350);const B=go(q);
const c=document.createElement('canvas');c.width=A.w*2;c.height=A.h;const g=c.getContext('2d'),m=g.createImageData(A.w,A.h),n=g.createImageData(A.w,A.h);
for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++){const i=((A.h-1-y)*A.w+x)*4,o=(y*A.w+x)*4;for(let k=0;k<3;k++){m.data[o+k]=B.a[i+k];n.data[o+k]=Math.min(255,Math.abs(B.a[i+k]-A.a[i+k])*6)}m.data[o+3]=n.data[o+3]=255}
g.putImageData(m,0,0);g.putImageData(n,A.w,0);out.push(c.toDataURL())}return out},{shots,room,gap});
res.forEach((u,i)=>require('fs').writeFileSync(__dirname+`/../../pub/roz_${tag}_${i}.png`,Buffer.from(u.split(',')[1],'base64')));await b.close()})();
