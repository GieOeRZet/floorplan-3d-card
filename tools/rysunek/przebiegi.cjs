// Przebiegi z modelu do rysunku: barwa (a), numery brył (i), normalne (n), głębokość (z), miejsca dotyku (t) i siatka pokoju (.geo).
// node przebiegi.cjs <pokój> <azymut> <szer> <wys> <nazwa> <święta 0/1>  -> pub/pokoj/<nazwa>_*.png
const { chromium } = require('playwright'), ROOT = require('path').resolve(__dirname, '../..');const fs=require('fs');const [,,room,az,W,H,name,season]=process.argv,only='';(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:500,height:500}});p.on('pageerror',e=>console.log('BŁĄD',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text().slice(0,300)));
await p.goto('file://'+ROOT+'/pub/model/pub/index.html?niebo=2');await p.evaluate(()=>card._scene.ready);await p.waitForTimeout(800);
const R=Object.fromEntries((await import(ROOT+'/src/plan.js')).ROOMS.map(q=>[q.id,q.rect]));
const out=await p.evaluate(async([room,az,W,H,rect,only,season])=>{const s=card._scene,{renderer,scene,camera,root}=s.three,wait=ms=>new Promise(r=>setTimeout(r,ms));
 const L=(id,on,rgb,b)=>s.setLamp(id,on,rgb,b);
 s.setNight(true);for(const r of ['salon','pokoj_pd','jadalnia','kuchnia','przedpokoj','pokoj_pn','sypialnia'])s.setRoomLight(r,false,[255,250,240],1);
 s.setSeason(season);s.setAquarium(true,1);s.setTank(null);L('choinka',true,[255,190,110],1);L('domki',true,[255,190,110],1);L('jadalnia_1',false,[255,250,240]);L('jadalnia_2',false,[255,250,240]);L('kuchnia_blat',true,[255,235,205],1);
 L('pasek_salon',true,[40,200,190],1);L('pasek_rtv',true,[40,150,255],1);L('pasek_pd',true,[60,120,255],1);await wait(300);s.zoomTo(room);await wait(2600);
 const V=camera.position.constructor,seen=new Map();scene.traverse(o=>{});
 // klasy THREE wyciągamy z istniejących obiektów
 const Cam=s.three.sun.shadow.camera.constructor;
 const A=az*Math.PI/180,E=33*Math.PI/180,[x0,y0,x1,y1]=rect,dx=Math.sin(A),dy=Math.cos(A);
 const c=root.localToWorld(new V((x0+x1)/2,95,(y0+y1)/2)),cam=new Cam(-1,1,1,-1,1,6000);
 const dir=root.localToWorld(new V(dx*Math.cos(E),Math.sin(E),dy*Math.cos(E))).sub(root.localToWorld(new V(0,0,0)));
 cam.position.copy(c).addScaledVector(dir,2500);cam.lookAt(c);cam.updateMatrixWorld();
 // kadr z rogów pokoju
 const inv=cam.matrixWorldInverse.copy(cam.matrixWorld).invert();let a=[1e9,-1e9,1e9,-1e9];const T=(v,e)=>Math.abs(v-e)<1?31.5:10.5;const far=[dx>0?x0-T(x0,32):x0,dy>0?y0-T(y0,32):y0,dx>0?x1:x1+T(x1,1284),dy>0?y1:y1+T(y1,912)];
 for(const x of [far[0],far[2]])for(const y of [far[1],far[3]])for(const z of [0,262]){if(z&&x===(dx>0?x1:x0)&&y===(dy>0?y1:y0))continue;const q=root.localToWorld(new V(x,z,y)).applyMatrix4(inv);a=[Math.min(a[0],q.x),Math.max(a[1],q.x),Math.min(a[2],q.y),Math.max(a[3],q.y)]}
 let cx=(a[0]+a[1])/2,cy=(a[2]+a[3])/2,hw=(a[1]-a[0])/2*1.1,hh=(a[3]-a[2])/2*1.1;if(hw/hh<W/H)hw=hh*W/H;else hh=hw*H/W;Object.assign(cam,{left:cx-hw,right:cx+hw,bottom:cy-hh,top:cy+hh});cam.updateProjectionMatrix();
 const planeAt=(n,x,z)=>{const N=root.localToWorld(new V(...n)).sub(root.localToWorld(new V(0,0,0))),P=root.localToWorld(new V(x,0,z));return {N,P}};
 const defs=[planeAt([1,0,0],far[0]+.3,0),planeAt([-1,0,0],far[2]-.3,0),planeAt([0,0,1],0,far[1]+.3),planeAt([0,0,-1],0,far[3]-.3)];
 class P0{constructor(n,c){this.normal=n;this.constant=c}}
 const planes=defs.map(({N,P})=>new P0(N,-N.dot(P)));while(planes.length<4)planes.push(new P0(new V(0,1,0),1e5));
 cam.layers.mask=1|4;renderer.setPixelRatio(1);renderer.setSize(W,H,false);
 const hide=[];const nearW=[];scene.traverse(o=>{if(o.isSprite)hide.push(o)});root.traverse(o=>{const w=o.userData.wall;if(w){const [ax,at]=w;const isNear=ax===0?(dx>0?Math.abs(at-x1)<4:Math.abs(at-x0)<4):(dy>0?Math.abs(at-y1)<4:Math.abs(at-y0)<4);if(isNear)hide.push(o)}});root.traverse(o=>{if(!o.isMesh)return;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,c=root.worldToLocal(o.localToWorld(b.getCenter(new V())));if(b.max.y-b.min.y>90&&b.max.x-b.min.x<12&&b.max.z-b.min.z<12&&Math.abs(c.x-(dx>0?x1:x0))<12&&Math.abs(c.z-(dy>0?y1:y0))<12)hide.push(o)});hide.forEach(o=>o.visible=false);
 const res={},pr=(x,y,z)=>{const q=root.localToWorld(new V(x,z,y)).project(cam);return [(q.x+1)/2*W,(1-q.y)/2*H]};const yn=dy>0?y1:y0,xn=dx>0?x1:x0,fx=dx>0?[far[0],x0]:[x1,far[2]],fy=dy>0?[far[1],y0]:[y1,far[3]];res.meta=JSON.stringify({caps:[[...fx.map(x=>pr(x,yn,0)),...fx.reverse().map(x=>pr(x,yn,260))],[...fy.map(y=>pr(xn,y,0)),...fy.reverse().map(y=>pr(xn,y,260))]],lint:[...[far[1],y0].map(y=>pr(xn,y,216)),...[y0,far[1]].map(y=>pr(xn,y,260))],scale:W/(2*hw),...(()=>{const o=new V(-1,1,0).unproject(cam),l=q=>{const v=root.worldToLocal(q.clone());return [v.x,v.z,v.y]};const at=(x,y,d)=>{const v=new V(x,y,-d).applyMatrix4(cam.matrixWorld);return l(v)};const p=at(cam.left,cam.top,0),sub=(a,b)=>a.map((v,i)=>v-b[i]);return {o:p,ex:sub(at(cam.left+1,cam.top,0),p),ey:sub(at(cam.left,cam.top-1,0),p),ed:sub(at(cam.left,cam.top,1),p)}})()});const gl=renderer.getContext(),snap=n=>{res[n]=renderer.domElement.toDataURL('image/png')};
 const draw=()=>{renderer.setRenderTarget(null);renderer.autoClear=true;renderer.clippingPlanes=planes;renderer.render(scene,cam)};
 const bg=scene.background,cc=renderer.getClearColor(new (scene.fog?.color||s.three.sun.color).constructor()).clone(),ca=renderer.getClearAlpha();scene.background=null;
 renderer.setClearColor(0x000000,0);
 res.scale=W/(2*hw);if(only)return res;
 const list=[];scene.traverse(o=>{if(o.isMesh||o.isLine||o.isPoints)list.push(o)});const orig=new Map(list.map(o=>[o,o.material]));
 const Basic=list.map(o=>o.material).flat().find(m=>m.type==='MeshBasicMaterial').constructor;const skip=m=>m.colorWrite===false||m.visible===false||m.blending===2||(m.transparent&&(m.depthWrite===false||m.opacity<.12));
 const bs=o=>{const m=[o.material].flat()[0];return m};
 const bsO=o=>[orig.get(o)].flat()[0];const off=list.filter(o=>o.visible&&skip(bs(o)));off.forEach(o=>o.layers.disableAll());
 const tm=renderer.toneMapping;renderer.toneMapping=0;const Col=s.three.sun.color.constructor;
 list.forEach((o,i)=>{const m=bs(o);o.material=new Basic({color:m.color?m.color.clone():0xffffff,map:m.map||null,alphaTest:m.alphaTest||0,alphaMap:m.alphaMap||null,transparent:m.transparent,opacity:m.opacity,side:m.side,vertexColors:!!m.vertexColors})});draw();snap('a');
 // normalne i głębokość: kolor z pozycji liczymy w onBeforeCompile
 const pack=(o,frag)=>{const m=[orig.get(o)].flat()[0],q=new Basic({color:o.userData.k9||0xffffff,side:m.side,map:(m.transparent||m.alphaTest)&&m.map?m.map:null,alphaTest:(m.transparent||m.alphaTest)&&m.map?.5:0});q.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('void main() {','varying vec3 vN9;varying float vD9;void main() {').replace('#include <project_vertex>','#include <project_vertex>\nvec3 n9=normal;\n#ifdef USE_INSTANCING\nn9=mat3(instanceMatrix)*n9;\n#endif\nvN9=normalMatrix*n9;vD9=-mvPosition.z;');sh.fragmentShader=sh.fragmentShader.replace('void main() {','varying vec3 vN9;varying float vD9;void main() {').replace(/#include <colorspace_fragment>/,frag)};q.customProgramCacheKey=()=>frag+!!q.map;return q};
 let k=0;const ids=new Map();list.forEach(o=>{const m=[orig.get(o)].flat()[0],key=(m.color?m.color.getHexString():'')+(m.map?m.map.uuid:'')+(o.parent?.id??0);if(!ids.has(key))ids.set(key,++k);const h=(ids.get(key)*2654435761>>>0)&0xffffff;o.userData.k9=new Col().setRGB((h>>16&255)/255,(h>>8&255)/255,(h&255)/255)});list.forEach(o=>o.material=pack(o,'gl_FragColor=vec4(diffuse,1.);'));draw();snap('i');
 list.forEach(o=>o.material=pack(o,'gl_FragColor=vec4(normalize(vN9)*(gl_FrontFacing?1.:-1.)*.5+.5,1.);'));draw();snap('n');
 list.forEach(o=>o.material=pack(o,'float d9=clamp((vD9-1500.)/2000.,0.,.9999);vec3 e9=fract(d9*vec3(1.,255.,65025.));e9-=e9.yzz*vec3(1./255.,1./255.,0.);gl_FragColor=vec4(e9,1.);'));draw();snap('z');
 
 const tapOf=o=>{for(let p=o;p;p=p.parent)if(p.userData.tap)return p.userData.tap;return null},names=[];
 off.forEach(o=>{if(tapOf(o)&&bsO(o).colorWrite===false&&o.isMesh)o.layers.mask=1});
 list.forEach(o=>{const t=tapOf(o);let k=0;if(t){const n=t.join(':');k=names.indexOf(n)+1;if(!k)k=names.push(n)}o.material=new Basic({color:new Col().setRGB(k/255,0,0),side:2});o.material.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <colorspace_fragment>','gl_FragColor=vec4(diffuse.r,0.,0.,1.);')}});draw();snap('t');
 const tris=[],M=new V();root.updateWorldMatrix(true,true);const bx=[x0-60,x1+60,y0-60,y1+160];
 for(const o of list){if(!o.isMesh||!o.visible||off.includes(o))continue;let vis=true;for(let p=o;p;p=p.parent)if(!p.visible)vis=false;if(!vis||o.userData.batch)continue;const m=bsO(o);if(m.transparent&&!m.map)continue;
  const g=o.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count,inst=o.isInstancedMesh?o.count:1,im=o.matrixWorld.clone();
  g.computeBoundingBox();if(inst===1){const c=root.worldToLocal(o.localToWorld(g.boundingBox.getCenter(new V()))),r=g.boundingBox.getSize(new V()).length()/2;if(c.x+r<bx[0]||c.x-r>bx[1]||c.z+r<bx[2]||c.z-r>bx[3])continue}
  for(let q=0;q<inst;q++){const mm=o.matrixWorld.clone();if(o.isInstancedMesh){o.getMatrixAt(q,im);mm.multiply(im)}for(let i=0;i<n;i++){M.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(mm);root.worldToLocal(M);tris.push(M.x,M.z,M.y)}}}
 const f=new Uint8Array(new Float32Array(tris).buffer);let bs9='';for(let i=0;i<f.length;i+=30000)bs9+=String.fromCharCode(...f.subarray(i,i+30000));res.geo=btoa(bs9);res.names=names;
 res.scale=W/(2*hw);return res},[room,+az,+W,+H,R[room],only||'',season==='1']);
if(out.err)console.log(out.err);fs.writeFileSync(`${ROOT}/pub/pokoj/${name}.json`,out.meta);delete out.meta;fs.writeFileSync(`${ROOT}/pub/pokoj/${name}.geo`,Buffer.from(out.geo,'base64'));delete out.geo;fs.writeFileSync(`${ROOT}/pub/pokoj/${name}_taps.json`,JSON.stringify(out.names));console.log(out.names.join(' '));for(const [k,v] of Object.entries(out))if(typeof v==='string')fs.writeFileSync(`${ROOT}/pub/pokoj/${name}_${k}.png`,Buffer.from(v.split(',')[1],'base64'));console.log(name,out.scale);process.exit()})();
