// widok z zewnątrz: node zew.cjs <niebo> <światła 0/1> <bramy 0/1> <nazwa> [W H skala] [az el odl x z y(cel w planie)]
const { chromium } = require('playwright');(async()=>{const [,,sky,lit,open,name,W=900,H=700,R=1,...cam]=process.argv;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:+W,height:+H},deviceScaleFactor:+R});
p.on('pageerror',e=>console.log('BŁĄD',e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))!/GPU stall|parallel/.test(m.text())&&console.log(m.text().slice(0,900))});
await p.addInitScript(()=>{Object.defineProperty(window,'WebSocket',{get(){return class{close(){}}},set(){}});});
await p.goto('file://'+__dirname+'/../../pub/index.html?niebo='+sky);await p.addStyleTag({content:'body>nav,body>p{display:none!important}#card{height:100%!important}'});await p.evaluate(()=>card._scene.ready);
await p.evaluate(({lit,open})=>{for(const e of ids.outdoor)set(e,lit==='1');if(open==='1')for(const e of gates)states[e]={state:'open',attributes:{}};card.hass=hass();const t=performance.now();card._outside=true;card._showView();console.info('start',performance.now()-t)},{lit,open});
await p.waitForTimeout(1500);
if(cam.length){const url=await p.evaluate(([az,el,d,x,z,y])=>new Promise(r=>requestAnimationFrame(()=>{const {renderer,scene,camera,root}=card._scene.three,T=camera.position.constructor,t=root.localToWorld(new T(x,z,y)),A=az*Math.PI/180,E=el*Math.PI/180;camera.position.set(Math.sin(A)*Math.cos(E),Math.sin(E),Math.cos(A)*Math.cos(E)).multiplyScalar(d).add(t);camera.lookAt(t);camera.updateMatrixWorld();renderer.render(scene,camera);r(renderer.domElement.toDataURL())})),cam.map(Number));require('fs').writeFileSync(__dirname+`/../../pub/zew_${name}.png`,Buffer.from(url.split(',')[1],'base64'))}
else await p.screenshot({path:__dirname+`/../../pub/zew_${name}.png`});
console.log(await p.evaluate(()=>{const {renderer:r}=card._scene.three;return JSON.stringify({calls:r.info.render.calls,tri:r.info.render.triangles})}));await b.close()})();
