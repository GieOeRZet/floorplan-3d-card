// prawdziwa droga palca: przytrzymaj przycisk widoku, zmierz, zamknij X, obróć, dotknij pokoju
const { chromium } = require('playwright');const [,,f,skrot,gest]=process.argv;(async()=>{const cfg=JSON.parse(require('fs').readFileSync(process.env.KONF));delete cfg.pictures;delete cfg.pictures_key;Object.assign(cfg,JSON.parse(process.env.C||'{}'));
const b=await chromium.launch({headless:false,args:['--use-gl=angle','--use-angle=gl','--ignore-gpu-blocklist']}),x=await b.newContext({viewport:{width:200,height:420},hasTouch:true,isMobile:true}),p=await x.newPage(),c=await x.newCDPSession(p);p.on('pageerror',e=>console.log('BŁĄD',e.message));p.on('console',m=>m.type()==='error'&&console.log('KONSOLA',m.text().slice(0,200)));
await p.goto('file://'+__dirname+'/../../pub/'+f+'.html?niebo=5');await p.addStyleTag({content:'body>nav,body>p{display:none!important}#card{height:100%!important}'});
await p.evaluate(async cfg=>{const n=new card.constructor(),hs=card._hass;n.setConfig(cfg);card.replaceWith(n);n.id='card';n.hass=hs;window.K=n;await n._scene.ready},cfg);await p.waitForTimeout(1500);
const T=(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),W=ms=>p.waitForTimeout(ms);
const st=()=>p.evaluate(()=>{const s=K._scene,e=K.shadowRoot.elementFromPoint(100,190);return s.three.camera.position.toArray().map(Math.round)+' zoom='+K._zoom+' lost='+s.lost+' nad='+e?.tagName+'.'+e?.className});
const drag=async n=>{const a=await st();await T('touchStart',[{x:60,y:150}]);for(let i=1;i<=5;i++){await T('touchMove',[{x:60+i*16,y:150}]);await W(50)}await T('touchEnd',[]);await W(900);const d=await st();console.log(n,a.split(' ')[0]!==d.split(' ')[0]?'OBRACA':'NIE OBRACA',a,'->',d)};
const at=fn=>p.evaluate(fn);const tap=async(X,Y,ms=30)=>{await T('touchStart',[{x:X,y:Y}]);await W(ms);await T('touchEnd',[])};
await drag('przed');
let q=await at(()=>{const r=K._viewButton.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await tap(...q,900);await W(300);
if(skrot)await at(()=>{const s=K._scene,m=s.measure;s.measure=(ms,l)=>m.call(s,250,l)});
q=await at(()=>{const b=[...K.shadowRoot.querySelectorAll('.device button')].find(q=>/płynno/.test(q.textContent)).getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]});await tap(...q);
await p.waitForFunction(()=>/Gotowe/.test(K.shadowRoot.querySelector('.device').textContent),null,{timeout:95000});await W(1500);console.log('po',await st());
await at(()=>{window.EV=[];for(const t of ['pointerdown','pointerup','pointercancel','click'])window.addEventListener(t,e=>EV.push(t.replace('pointer','')+e.pointerId+(e.isPrimary?'P':'')+':'+(e.composedPath()[0].className||e.composedPath()[0].tagName)),true)});
const F=dy=>[40,100,160].map((x,i)=>({x,y:(gest[1]==='g'?20:130)+dy,id:11+i}));
if(gest&&gest!=='brak'){await T('touchStart',F(0).slice(0,1));await T('touchStart',F(0).slice(0,2));await T('touchStart',F(0));for(let i=1;i<6;i++){await T('touchMove',F(i*25));await W(20)}if(gest[0]==='c')await T('touchCancel',[]);if(gest[0]==='k')await T('touchEnd',[]);if(gest[0]==='z'){}await W(500);console.log('po geście, panel ukryty:',await at(()=>K.shadowRoot.querySelector('.device').hidden))}

q=await at(()=>{const r=K.shadowRoot.querySelector('.device .close').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await tap(...q);await W(1200);
await drag('po teście');await tap(100,190);await W(2500);console.log('dotknięcie',await st());console.log(JSON.stringify(await at(()=>{const o=K._scene.three.controls;return o&&{e:o.enabled}})));await b.close();process.exit()})()
