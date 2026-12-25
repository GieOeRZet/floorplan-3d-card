// podwójne dotknięcie poza pokojem: node dwa.cjs plik; zwykłe, ze ślizgiem, po zrzucie trzema palcami; oraz czego NIE ma robić
const { chromium } = require('playwright');const f=process.argv[2];(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const x=await b.newContext({viewport:{width:240,height:480},hasTouch:true,isMobile:true}),p=await x.newPage(),c=await x.newCDPSession(p);p.on('pageerror',e=>console.log('BŁĄD',e.message));
await p.addInitScript(()=>{for(const t of ['pointerdown','pointermove','pointerup','pointercancel'])window.addEventListener(t,e=>{if(window.GLUCHY&&e.isTrusted)e.stopImmediatePropagation()},true)});
await p.goto('file://'+__dirname+'/../../pub/'+f+'.html?niebo=5');await p.addStyleTag({content:'body>nav,body>p{display:none!important}#card{height:100%!important}'});await p.evaluate(()=>card._scene.ready);
const T=(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),W=ms=>p.waitForTimeout(ms);
const wejdz=async()=>{await p.evaluate(()=>card._zoomTo('pokoj_pd'));await p.waitForFunction(()=>!/przelot tak/.test(card._scene.control().text),null,{timeout:20000});await W(300)};
const tap=async(x,y,s=0)=>{await T('touchStart',[{x,y}]);if(s)await T('touchMove',[{x:x+s,y}]);await T('touchEnd',[])};
const test=async(n,run,chce)=>{await wejdz();await run();await W(700);const z=await p.evaluate(()=>card._zoom||null);console.log((z===null)===chce?'OK ':'ŹLE',n,'pokój',z)};
const [px,py]=[60,348],mid=await(async()=>{await wejdz();console.log('pod palcem',await p.evaluate(()=>[[60,348],[100,60],[120,215]].map(([x,y])=>{let e=document.elementFromPoint(x,y);while(e.shadowRoot?.elementFromPoint(x,y)&&e.shadowRoot.elementFromPoint(x,y)!==e)e=e.shadowRoot.elementFromPoint(x,y);return e.tagName+(e.id||e.className)}).join()));return [120,215]})();
await wejdz();
await test('zwykłe',async()=>{await tap(px,py);await W(60);await tap(px,py)},true);
await test('ze ślizgiem 11 px',async()=>{await tap(px,py,11);await W(60);await tap(px,py,11)},true);
await test('u góry na innym pokoju',async()=>{await tap(100,60);await W(60);await tap(100,60)},true);
await test('w pokoju',async()=>{await tap(...mid);await W(60);await tap(...mid)},false);
await test('jedno',async()=>{await tap(px,py)},false);
await test('przeciąganie dwa razy',async()=>{for(let i=0;i<2;i++){await T('touchStart',[{x:px,y:py}]);for(let k=1;k<5;k++)await T('touchMove',[{x:px+k*9,y:py}]);await T('touchEnd',[])}},false);
await test('szczypanie',async()=>{for(let i=0;i<2;i++){await T('touchStart',[{x:px,y:py}]);await T('touchStart',[{x:px,y:py},{x:px+40,y:py+5}]);await T('touchEnd',[])}},false);
await p.evaluate(()=>card._scene.revive());
await test('szczypanie po panelu',async()=>{for(let i=0;i<2;i++){await T('touchStart',[{x:px,y:py}]);await T('touchStart',[{x:px,y:py},{x:px+40,y:py+5}]);await T('touchEnd',[{x:px,y:py}]);await T('touchEnd',[]);await W(50)}},false);
await test('zwykłe po panelu',async()=>{await tap(px,py);await W(60);await tap(px,py)},true);
await p.evaluate(()=>card._zoomTo(null));await W(900);await T('touchStart',[{x:120,y:215}]);await T('touchStart',[{x:120,y:215},{x:150,y:220}]);await T('touchEnd',[{x:120,y:215}]);await T('touchEnd',[]);await W(900);console.log('OK/ŹLE dom, szczypnięcie wybrało:',await p.evaluate(()=>card._zoom));
const F=[40,100,160].map((x,i)=>({x,y:90,id:11+i}));
await test('po zrzucie 3 palcami (bez puszczenia)',async()=>{await T('touchStart',F.slice(0,1));await T('touchStart',F.slice(0,2));await T('touchStart',F);await p.evaluate(()=>{window.addEventListener('touchcancel',e=>{if(!window.J)e.stopImmediatePropagation()},true);window.GLUCHY=true});await T('touchCancel',[]);await p.evaluate(()=>{window.J=1});await W(300);await tap(px,py);await W(60);await tap(px,py)},true);
await b.close()})()
