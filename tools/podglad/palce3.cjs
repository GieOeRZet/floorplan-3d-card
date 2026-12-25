// g = po geście przeglądarka nie wysyła już pointer* (tak robi telefon)
// zrzut trzema palcami na domu: node palce3.cjs plik c|k|r  (c = system odbiera palce, k = zwykłe puszczenie, r = po kolei)
const { chromium } = require('playwright');const [,,f,jak]=process.argv;(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),x=await b.newContext({viewport:{width:200,height:400},hasTouch:true,isMobile:true}),p=await x.newPage(),c=await x.newCDPSession(p);p.on('pageerror',e=>console.log(jak,'BŁĄD',e.message));
await p.addInitScript(()=>{for(const t of ['pointerdown','pointermove','pointerup','pointercancel'])window.addEventListener(t,e=>{if(window.GLUCHY&&e.isTrusted)e.stopImmediatePropagation()},true)});
await p.goto('file://'+__dirname+'/../../pub/'+f+'.html?niebo=1');await p.addStyleTag({content:'body>nav,body>p{display:none!important}#card{height:100%!important}'});await p.evaluate(()=>card._scene.ready);
const T=(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),W=ms=>p.waitForTimeout(ms);
const st=()=>p.evaluate(()=>{const s=card._scene;return s.three.camera.position.toArray().map(Math.round)+' cel='+s.three.controls.target.toArray().map(Math.round)+' zoom='+card._zoom+' '+s.control?.().text});
const drag=async n=>{const a=await st();await T('touchStart',[{x:60,y:150}]);for(let i=1;i<=5;i++){await T('touchMove',[{x:60+i*16,y:150}]);await W(50)}await T('touchEnd',[]);await W(700);const d=await st();console.log(jak,n,a.split(' ')[0]!==d.split(' ')[0]?'OBRACA':'NIE OBRACA',d)};
const F=d=>[40,100,160].map((x,i)=>({x,y:90+d,id:11+i}));
await T('touchStart',F(0).slice(0,1));await T('touchStart',F(0).slice(0,2));await T('touchStart',F(0));for(let i=1;i<7;i++){await T('touchMove',F(i*20));await W(16)}
if(jak==='g')await p.evaluate(()=>{window.GLUCHY=true});if(jak==='c'||jak==='g')await T('touchCancel',[]);if(jak==='k')await T('touchEnd',[]);if(jak==='r'){await T('touchEnd',F(120).slice(1));await T('touchEnd',F(120).slice(2));await T('touchEnd',[])}
if(jak==='h'){await T('touchCancel',[]);await p.evaluate(()=>{for(const t of ['blur','focus'])window.dispatchEvent(new Event(t))})}
await W(500);console.log(jak,'po geście',await st());await drag('1');await drag('2');
await T('touchStart',[{x:100,y:190}]);await W(20);await T('touchEnd',[]);await W(1500);console.log(jak,'dotknięcie',await st());console.log(jak,await p.evaluate(()=>card._watcher?.text()));{const r=await p.evaluate(()=>{card._zoomTo(null);const r=card._viewButton.getBoundingClientRect();return [r.x+20,r.y+8]});await W(1500);await p.evaluate(()=>0);const q=await p.evaluate(()=>{const r=card._viewButton.getBoundingClientRect();return [r.x+20,r.y+8]});await T('touchStart',[{x:q[0],y:q[1]}]);await W(900);await T('touchEnd',[]);await W(200);console.log(jak,'przytrzymanie otwiera panel:',await p.evaluate(()=>!card.shadowRoot.querySelector('.device').hidden))}
await b.close()})()
