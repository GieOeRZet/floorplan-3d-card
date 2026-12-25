# Rysunek całego domu: kreska i barwa jak w pokoju, szafki przy zdjętych ścianach jak ze szkła. Wynik: obraz, atlas map światła, opis miejsc.
import os,sys,cv2,json,base64,numpy as np
from PIL import Image
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../pub/dom/');name=sys.argv[1];season=name=='s1'
rd=lambda k:cv2.imread(f'{D}{name}_{k}.png',-1);T=rd('t')[...,2];H,W=T.shape;u=1.0
g=lambda i,s:cv2.GaussianBlur(i.astype(np.float32),(0,0),max(s,.3));el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(max(1,int(n))|1,)*2)
J=json.load(open(D+name+'.json'));sc=J['scale'];taps=json.load(open(D+name+'_taps.json'));o_,ex,ey,ed_=[np.array(J[k]) for k in('o','ex','ey','ed')]
pr=lambda p:np.array([np.dot(np.array(p)-o_,ex)*sc,np.dot(np.array(p)-o_,ey)*sc])
LM={**np.load(D+name+'_a.npz'),**np.load(D+name+'_b.npz')}
up2=lambda a:cv2.resize(a,(W,W*a.shape[0]//a.shape[1]),interpolation=cv2.INTER_CUBIC)[:H]
ao=up2(LM['ao']);ao=np.clip(1-ao,0,1)*.42 if ao.shape[0]==H else np.vstack([np.clip(1-ao,0,1)*.42,np.zeros((H-ao.shape[0],W),np.float32)])
def rysuj(z_):
    A,I,N,Z=[rd(k+z_) for k in 'ainz']
    m=Z[...,3]>127;zz=Z[...,2::-1].astype(float)/255;d=np.where(m,(zz[...,0]+zz[...,1]/255+zz[...,2]/65025)*2000,4000).astype(np.float32)
    n=N[...,2::-1].astype(np.float32)/127.5-1;n*=np.where(n[...,2]<-.02,-1,1)[...,None];n[~m]=0;E=np.radians(60);up=n[...,1]*np.cos(E)+n[...,2]*np.sin(E);hz=-n[...,1]*np.sin(E)+n[...,2]*np.cos(E)
    a=A[...,:3].copy()
    for _ in range(3):a=cv2.bilateralFilter(a,7,24,5)
    lab=cv2.cvtColor(a.astype(np.float32)/255,cv2.COLOR_BGR2Lab);L=15+lab[...,0]*.83;ch=np.hypot(lab[...,1],lab[...,2]);lab[...,1:]*=(.55+.75*np.clip((ch-4)/9,0,1))[...,None];dk=np.clip((32-L)/16,0,1);lab[...,2]-=dk*7;lab[...,0]=L;lab[...,1]+=dk*1.5
    base=np.clip(cv2.cvtColor(lab,cv2.COLOR_Lab2BGR),0,1)
    left=-n[...,0];lit=.60+.40*np.clip(up,0,1)+.24*np.clip(left,0,1)*(1-np.clip(up,0,1))+.10*np.clip(hz,0,1)*(1-np.clip(up,0,1));q=.09;b=np.floor(lit/q);lit=.45*lit+.55*(b+np.clip((lit/q-b-.5)/.25+.5,0,1))*q
    # czy AO to zakrycie
    e=np.zeros((H,W),np.float32);edn=e.copy()
    for s in((0,1),(1,0)):e=np.maximum(e,np.abs(np.roll(d,s,(0,1))+np.roll(d,(-s[0],-s[1]),(0,1))-2*d));edn=np.maximum(edn,np.linalg.norm(np.roll(n,s,(0,1))-np.roll(n,(-s[0],-s[1]),(0,1)),axis=2))
    i3=I[...,:3].astype(int);idd=np.zeros((H,W),bool);al=np.zeros((H,W),np.float32)
    for ax in(0,1):idd|=np.abs(i3-np.roll(i3,1,ax)).sum(2)>12;al=np.maximum(al,np.linalg.norm(lab-np.roll(lab,2,ax),axis=2))
    dep=np.clip((e-1.6)/1.6,0,1);big=np.clip((e-14)/10,0,1);cr=np.clip((edn-.38)/.25,0,1)
    thin=np.maximum(np.maximum(idd*.92,cr*.8),np.maximum(dep,np.clip((al-4.5)/8,0,1)*.5)).astype(np.float32)
    nb,lb,st,_=cv2.connectedComponentsWithStats((thin>.3).astype(np.uint8),connectivity=8);thin*=(st[lb,4]>40)|(lb==0)
    dens=np.clip((g(thin,8)-.22)/.25,0,1);ink=np.maximum(cv2.dilate(thin,el(2))*(1-.72*dens),cv2.dilate(big,el(3.6))*(1-.35*dens));ink=np.clip(g(ink,.75)*1.2,0,1)
    return m,d,base,lit,ink
PAD=72;F=6;pad=lambda a,v=0:cv2.copyMakeBorder(a,PAD,PAD,PAD,PAD,cv2.BORDER_CONSTANT,value=v)
m,d,base,lit,ink=rysuj('');mg,dg,bg_,lg_,ig_=rysuj('g');rng=np.random.default_rng(3)
K=np.array([.085,.062,.055])*.9;img=base*(lit*(1-ao*m))[...,None]
# szafki przy zdjętych ścianach: nalot koloru i jasny kontur, pod spodem widać podłogę
gh=(d-dg>1.5)&mg;gf=gh.astype(np.float32);img=img*(1-.36*gf[...,None])+(bg_*lg_[...,None]*.75+.22)*.36*gf[...,None]
edge=np.clip(g(cv2.dilate(gh.astype(np.uint8),el(4))-cv2.erode(gh.astype(np.uint8),el(3)),.8)*1.2,0,1)*(cv2.dilate(gh.astype(np.uint8),el(6))>0)
line=np.maximum(ig_*gf*.75,edge*.8);ink=np.maximum(ink*(1-.45*gf),line)
for t in('boiler:temperature','boiler:water'):
    if t in taps:img[(T==taps.index(t)+1)&m]=(.10,.09,.085)
c=pad(img.astype(np.float32));k=pad(ink);M=pad(m.astype(np.uint8));hh,ww=M.shape
fl=(M*255).copy();cv2.floodFill(fl,np.zeros((hh+2,ww+2),np.uint8),(0,0),255);gl=fl==0;B=(M>0)|gl
P=lambda p:[float(v+PAD) for v in pr(p)]
XT=888.15;tvq=[P((XT,y,z)) for y,z in((251.7,170.7),(108.3,170.7),(108.3,90.7),(251.7,90.7))];tv=np.zeros((hh,ww),np.uint8);cv2.fillPoly(tv,[np.array(tvq).round().astype(np.int32)],1)
TT=int(28*sc*np.cos(np.radians(60)));ys=np.where(B.any(0),hh-1-np.argmax(B[::-1],0),-1);slab=np.zeros((hh,ww),bool)
for x in np.where(ys>0)[0]:slab[ys[x]+1:min(hh,ys[x]+TT),x]=True
slab&=~B;gr=np.gradient(cv2.blur(ys.astype(np.float32)[None],(41,1))[0]);c=np.where(slab[...,None],np.where((gr>0)[None,:,None],np.array([.40,.42,.48]),np.array([.28,.30,.35])),c)
full=(B|slab).astype(np.uint8);sil=cv2.dilate(full,el(6))-cv2.erode(full,el(3));ed2=(cv2.dilate(B.astype(np.uint8),el(3))*slab).astype(np.float32);ge=cv2.dilate(gl.astype(np.uint8),el(4))-cv2.erode(gl.astype(np.uint8),el(2))
turn=np.zeros((hh,ww),np.float32);sg=np.sign(gr)
for x in np.where((np.abs(np.diff(sg))>0)&(ys[1:]>0)&(ys[:-1]>0))[0]:turn[:,max(0,x-1):x+2]=1
k=np.maximum(np.maximum(k,np.clip(g(np.maximum(sil,ge).astype(np.float32),.8)*1.2,0,1)),np.maximum(g(ed2,.7),turn*slab))*(1-cv2.erode(tv,el(4)))
al=(full>0)&~gl&~(tv>0);al=np.maximum(al.astype(np.float32),k);c=c*(1-k[...,None])+K*k[...,None]
c*=(1+.010*cv2.resize(rng.standard_normal((hh//60+2,ww//60+2)).astype(np.float32),(ww,hh),interpolation=cv2.INTER_CUBIC))[...,None]
yy,xx=np.mgrid[0:hh,0:ww].astype(np.float32);nz=lambda s:cv2.resize(rng.standard_normal((hh//s+2,ww//s+2)).astype(np.float32),(ww,hh),interpolation=cv2.INTER_CUBIC)
c=cv2.remap(np.dstack([c*al[...,None],al]).astype(np.float32),xx+nz(70)*.8,yy+nz(70)*.8,cv2.INTER_LINEAR);a=c[...,3:];rgb=np.where(a>.004,c[...,:3]/np.maximum(a,.004),0)
Image.fromarray((np.dstack([rgb[...,::-1],a]).clip(0,1)*255).round().astype(np.uint8)).save(D+name+'.webp',quality=84,method=5,alpha_quality=85)
# atlas: z każdej mapy tylko prostokąt, w którym coś świeci
maps={};items=[]
for n_ in sorted(LM):
    if n_=='ao':continue
    v=np.clip(LM[n_],0,None);pk=float(np.clip(np.percentile(v[v>v.max()*.02],99.7) if v.max()>.01 else .05,.05,2.4));q=v/pk>.012
    if not q.any():continue
    yy_,xx_=np.where(q);y0,y1,x0,x1=yy_.min(),yy_.max()+1,xx_.min(),xx_.max()+1;items.append((n_,pk,np.sqrt(np.clip(v[y0:y1,x0:x1]/pk,0,1)),x0+PAD//F,y0+PAD//F))
AW=2048;X=Y=R_=0;pl=[]
for n_,pk,a,fx,fy in sorted(items,key=lambda t:-t[2].shape[0]):
    h_,w_=a.shape
    if X+w_>AW:X=0;Y+=R_+2;R_=0
    pl.append((a,X,Y));maps[n_]=[X,Y,w_,h_,int(fx),int(fy),round(pk,4)];X+=w_+2;R_=max(R_,h_)
at=np.zeros((Y+R_,AW),np.float32)
for a,x,y in pl:at[y:y+a.shape[0],x:x+a.shape[1]]=a
at+=(np.random.default_rng(2).random(at.shape)-.5)/255*(at>0);Image.fromarray((at*255).round().clip(0,255).astype(np.uint8)).save(D+name+'-swiatla.webp',quality=80,method=5)
# dotyk: kanał R = miejsce, G = pomieszczenie
# wygładzone krawędzie dają numery obcych miejsc: zostaje tylko piksel zgodny z większością sąsiadów, a miejsce tylko w swoim pokoju
for _ in range(2):same=sum((np.roll(T,(i,j),(0,1))==T).astype(np.uint8) for i in(-1,0,1) for j in(-1,0,1));T=np.where(same>=5,T,0)
import subprocess
plan=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../src/plan.js')
rooms=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"const p=await import('file://{os.path.abspath(plan)}');console.log(JSON.stringify(p.ROOMS.map(r=>[r.id,r.name,r.rect])))"]))
Tp=pad(T)[3::6,3::6];Dp=pad(d)[3::6,3::6];mp=M[3::6,3::6]>0;gy,gx=np.mgrid[0:Tp.shape[0],0:Tp.shape[1]];Pw=o_+((gx*6+3-PAD)/sc)[...,None]*ex+((gy*6+3-PAD)/sc)[...,None]*ey+(Dp+1500)[...,None]*ed_
keep={};tm=np.zeros(Tp.shape,np.uint8);want=lambda t:t.split(':')[0] in('shutter','window','tv','aquarium','lamp','room','door') and t!='lamp:gwiazdy_kuchnia'
for v in np.unique(Tp):
    if v and want(taps[v-1]):keep[taps[v-1]]=len(keep)+1;tm[Tp==v]=len(keep)
rm=np.zeros(Tp.shape,np.uint8);best=np.full(Tp.shape,1e9)
for i,(id_,_,(x0,y0,x1,y1)) in enumerate(rooms):
    q=np.hypot(np.maximum(np.maximum(x0-Pw[...,0],Pw[...,0]-x1),0),np.maximum(np.maximum(y0-Pw[...,1],Pw[...,1]-y1),0));o=(q<best)&(q<60)&mp;rm[o]=i+1;best[o]=q[o]
rm=cv2.medianBlur(rm,5);_,lb=cv2.distanceTransformWithLabels((rm==0).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)   # szyby i ekran: pokój najbliższego piksela
to=np.zeros(lb.max()+1,np.uint8);to[lb[rm>0]]=rm[rm>0];o=(gl[3::6,3::6]|(cv2.dilate(gl.astype(np.uint8),el(9))[3::6,3::6]>0))&(rm==0);rm[o]=to[lb][o]
one=[i+1 for i,q in enumerate(rooms) if q[0] in('salon','jadalnia','kuchnia')]
for t,v in keep.items():
    if t.startswith('door') or not (tm==v).any():continue
    w=np.bincount(rm[tm==v],minlength=len(rooms)+1);w[0]=0;h_=int(w.argmax());tm[(tm==v)&~np.isin(rm,one if h_ in one else [h_])]=0
fr=np.zeros((hh,ww),np.uint8);cv2.fillPoly(fr,[np.array([P((919.8,y,z)) for y,z in((292,39),(72,39),(72,8),(292,8))]).round().astype(np.int32)],1);fr=fr[3::6,3::6]>0
free=(tm==0)|(tm==keep.get('lamp:pasek_rtv',-1));keep['lamp:szafka']=len(keep)+1;tm[fr&free&(np.abs(Pw[...,0]-920)<4)]=keep['lamp:szafka']
png=base64.b64encode(cv2.imencode('.png',np.dstack([np.zeros_like(tm),rm,tm]),[cv2.IMWRITE_PNG_COMPRESSION,9])[1]).decode()
def otoczka(x0,y0,x1,y1):
    q=np.array([P((x,y,z)) for x in(x0-8,x1+1) for y in(y0-8,y1+1) for z in(0,261)],np.float32);return cv2.convexHull(q)[:,0].tolist()
slots=[[P((919.8,b1,8)),P((919.8,b0,8)),P((919.8,a0,37.9)),P((919.8,a1,37.9))] for a0,a1,b0,b1 in((155.25,156.75,162.25,163.75),(217.25,218.75,224.25,225.75))]
dots=[]
if season:
    for i in range(130):
        z=30+127*i/130;f=i*2.39996;q=50*max(.05,1-((z-26)/139)**1.15);p=(1010+np.cos(f)*q*.99,92+np.sin(f)*q*.99,z);v=pr(p)
        if d[int(v[1]),int(v[0])]>float(np.dot(np.array(p)+[2,2,1]-o_,ed_))-1503:dots.append([*P(p),i%2])
KL=dict(lazienka=[(128,384,200)],pokoj_pn=[(717,198,225)],pokoj_pd=[(191.5,745,212)],garderoba=[(146,104,200)],wiatrolap=[(711,712,240)],spizarnia=[(884,793.5,256)],kotlownia=[(484.5,720.5,208)],wc=[(884,647,246)],kuchnia_sufit=[(1124.75,744,184)],kuchnia_blat=[(x,872,248) for x in(1032,1124.75,1217)],jadalnia_1=[(1196,471.75,184)],jadalnia_2=[(1196,439.7,184),(1196,503.7,184)],przedpokoj=[(x,472,256) for x in(377,618,858.75)],sypialnia_2=[(381,206,178),(404,203,208)],sypialnia_1=[(392,186,192)],salon=[(1080+t*48,205+np.sin(t*np.pi)*9,226) for t in(-.77,-.35,.35,.77)])
size=dict(wc=30,wiatrolap=34,pokoj_pn=36,salon=16,przedpokoj=12,kuchnia_blat=10,spizarnia=12)
bulbs={k:[[*P(p),round(size.get(k,18)*sc/2.2,1)] for p in v] for k,v in KL.items()}
panes=[dict(id=i,light=l,quad=[P(p) for p in q]) for i,l,q in(('salon','salon',[(946,3,230),(1215,3,230),(1215,3,0),(946,3,0)]),('sypialnia','sypialnia_2',[(297,3,230),(437,3,230),(437,3,0),(297,3,0)]),('pokoj_pn','pokoj_pn',[(637,3,230),(777,3,230),(777,3,90),(637,3,90)]),('lazienka','lazienka',[(3,421,230),(3,301,230),(3,301,160),(3,421,160)]))]
yb,xb=np.where(full>0);r1=lambda o:json.loads(json.dumps(o),parse_float=lambda s_:round(float(s_),1))
json.dump(dict(w=ww,h=hh,bounds=[int(xb.min()),int(yb.min()),int(xb.max()),int(yb.max())],field=[ww//F,hh//F],atlas=[AW,at.shape[0]],maps=maps,tv=r1(tvq),slots=r1(slots),dots=r1(dots),panes=r1(panes),bulbs=r1(bulbs),corners=r1({'pasek_salon':[P((1279,37,.5)),P((1279,37,200))]}),rooms={i:dict(name=nm,hull=r1(otoczka(*q))) for i,nm,q in rooms},roomIds=[i for i,_,_ in rooms],tap=dict(w=tm.shape[1],h=tm.shape[0],ids=keep,png=png)),open(D+name+'.dane.json','w'),separators=(',',':'))
print(name,ww,hh,'atlas',at.shape,len(maps),'map', 'szkło',int(gh.sum()))
