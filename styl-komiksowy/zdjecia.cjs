const { chromium } = require('playwright'); const fs=require('fs'); const S=process.cwd()+'/';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1000,height:1040},deviceScaleFactor:3});p.setDefaultTimeout(60000);
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text().slice(0,400)));
await p.goto('file://'+S+'index.html?niebo=5&el=89.98');await p.addStyleTag({content:'nav,p{display:none!important}#card{height:100%!important}'});await p.waitForTimeout(800);
await p.evaluate(()=>{ids.light.concat(ids.outdoor,['input_boolean.swieta']).forEach(e=>{states[e]={state:'off',attributes:{}}});states['media_player.tv']={state:'off',attributes:{}};card.hass=hass();});await p.waitForTimeout(4000);
const save=async(n,m)=>{const u=await p.evaluate(m=>window.__shot(m),m);fs.writeFileSync(S+n+'.png',Buffer.from(u.split(',')[1],'base64'));};
const rects={garderoba:[32,32,217,211.5],lazienka:[32,221.5,217,552],sypialnia:[227,32,557,364.5],pokoj_pn:[567,32,867,364.5],salon:[877,32,1284,364.5],otwarta:[877,32,1284,912],przedpokoj:[227,392,877,552],pokoj_pd:[32,579,351,912],kotlownia:[361.5,579,607.5,862],wiatrolap:[617.5,579,804,862],wc:[814,579,954.5,715.5],spizarnia:[814,725,954.5,862],jadalnia:[877,364.5,1284,579],kuchnia:[965.5,579,1284,912]};
const [light,vx,vy,vf]=process.argv.slice(2);
const proj=async o=>{fs.writeFileSync(o+'proj.json',JSON.stringify(await p.evaluate(r=>Object.fromEntries(Object.entries(r).map(([k,[a,b,c,d]])=>[k,[window.__proj(a,b,260),window.__proj(c,d,260)]])),rects)));};
await p.evaluate(r=>{states['light.'+r]={state:'on',attributes:{brightness:255,rgb_color:[255,250,240]}};card.hass=hass();},light);await p.waitForTimeout(900);
for(const [o,v] of [['',null],['z_',[+vx,+vy,+vf]]]){await p.evaluate(v=>v&&window.__view(...v),v);const D=S+light+'/'+(v?'zoom/':'caly/');fs.mkdirSync(D,{recursive:true});await proj(D);
for(const [n,m] of [['n','n'],['z','z'],['c','c']]) await save(light+'/'+(v?'zoom/':'caly/')+n,m);}
await b.close();console.log('ok');})();
