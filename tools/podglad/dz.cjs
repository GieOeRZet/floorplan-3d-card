// rzut działki: node dz.cjs <niebo> <światła 0/1> <bramy 0/1> [W H skala]
const { chromium } = require('playwright');(async()=>{const [,,sky,lit,open,W=900,H=900,R=1]=process.argv;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:+W,height:+H},deviceScaleFactor:+R});
p.on('pageerror',e=>console.log('BŁĄD',e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))!/GPU stall|parallel/.test(m.text())&&console.log(m.text().slice(0,600))});
await p.addInitScript(()=>{Object.defineProperty(window,'WebSocket',{get(){return class{close(){}}},set(){}});});
await p.goto('file://'+__dirname+'/../../pub/index.html?dzialka&niebo='+sky);await p.addStyleTag({content:'body>nav,body>p{display:none!important}#card{height:100%!important}'});await p.evaluate(()=>card._scene.ready);
await p.evaluate(({lit,open})=>{for(const e of ids.outdoor)set(e,lit==='1');card.hass=hass();if(open==='1')for(const e of gates)states[e]={state:'open',attributes:{}};card.hass=hass()},{lit,open});
await p.waitForTimeout(3000);console.log(await p.evaluate(()=>{const {renderer:r,camera:c}=card._scene.three;return JSON.stringify({calls:r.info.render.calls,tri:r.info.render.triangles,y:c.position.y})}));
await p.screenshot({path:__dirname+`/../../pub/dz_${sky}${lit}${open}.png`});await b.close()})();
