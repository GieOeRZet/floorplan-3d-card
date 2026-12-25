# Rysunek pokoju: gładkie barwy, dwa-trzy tony na bryle, tusz, podstawa; okno i ekran wycięte. Wynik: obraz, atlas świateł, opis miejsc.
import os,cv2,json,numpy as np,sys
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../pub/pokoj/')
def run(name):
    rd=lambda k:cv2.imread(f'{D}{name}_{k}.png',-1)
    A,I,N,Z=[rd(k) for k in 'ainz']; H,W=A.shape[:2]; u=W/2400
    g=lambda i,s:cv2.GaussianBlur(i.astype(np.float32),(0,0),max(s,.3)); el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(max(1,int(n))|1,)*2)
    m=(Z[...,3]>127); J=json.load(open(f'{D}{name}.json')); sc=J['scale']
    zz=Z[...,2::-1].astype(np.float64)/255; d=(zz[...,0]+zz[...,1]/255+zz[...,2]/65025)*2000; d=np.where(m,d,4000).astype(np.float32)
    n=N[...,2::-1].astype(np.float32)/127.5-1; n[~m]=0
    E=np.radians(33); up=n[...,1]*np.cos(E)+n[...,2]*np.sin(E); hz=-n[...,1]*np.sin(E)+n[...,2]*np.cos(E)      # w gore i ku widzowi
    # --- barwa: gladka plama bez slojow ---
    a=A[...,:3].copy()
    for _ in range(4): a=cv2.bilateralFilter(a,9,26,7)
    lab=cv2.cvtColor(a.astype(np.float32)/255,cv2.COLOR_BGR2Lab); L=lab[...,0]
    L=15+L*.83; ch=np.hypot(lab[...,1],lab[...,2]); lab[...,1:]*=(.55+.75*np.clip((ch-4)/9,0,1))[...,None]; dark=np.clip((32-L)/16,0,1); lab[...,2]-=dark*7; lab[...,0]=L; lab[...,1]+=dark*1.5
    base=np.clip(cv2.cvtColor(lab,cv2.COLOR_Lab2BGR),0,1)
    # --- swiatlo: z gory i z lewej, trzy tony, rzucony cien ---
    left=-n[...,0]
    lit=.60+.40*np.clip(up,0,1)+.24*np.clip(left,0,1)*(1-np.clip(up,0,1))+.10*np.clip(hz,0,1)*(1-np.clip(up,0,1))
    q=.09; b=np.floor(lit/q); lit=.45*lit+.55*(b+np.clip((lit/q-b-.5)/.25+.5,0,1))*q
    LM=np.load(f'{D}{name}_swiatla.npz'); up2=lambda a:cv2.resize(a,(W,W*a.shape[0]//a.shape[1]),interpolation=cv2.INTER_CUBIC)
    a0=up2(LM['ao']); a0=np.vstack([a0,np.ones((max(0,H-a0.shape[0]),W),np.float32)])[:H]; ao=np.clip(1-a0,0,1)*.62*m; sh=0
    # --- tusz ---
    k=1; e=np.zeros((H,W),np.float32); ed=e.copy()
    for s0,s1 in((0,1),(1,0)):
        e=np.maximum(e,np.abs(np.roll(d,(s0,s1),(0,1))+np.roll(d,(-s0,-s1),(0,1))-2*d)); ed=np.maximum(ed,np.linalg.norm(np.roll(n,(s0,s1),(0,1))-np.roll(n,(-s0,-s1),(0,1)),axis=2))
    i3=I[...,:3].astype(int); idd=np.zeros((H,W),bool)
    for ax in(0,1): idd|=np.abs(i3-np.roll(i3,1,ax)).sum(2)>12
    al=np.zeros((H,W),np.float32); la=lab[...,0]
    for ax in(0,1): al=np.maximum(al,np.linalg.norm(lab-np.roll(lab,2,ax),axis=2))
    dep=np.clip((e-1.6)/1.6,0,1); big=np.clip((e-14)/10,0,1); cr=np.clip((ed-.38)/.25,0,1)
    thin=np.maximum(np.maximum(idd*.92,cr*.8),np.maximum(dep,np.clip((al-4.5)/8,0,1)*.6)).astype(np.float32)
    nb,lb,st,_=cv2.connectedComponentsWithStats((thin>.3).astype(np.uint8),connectivity=8); thin*=(st[lb,4]>70*u*u*1.0)|(lb==0)
    dens=np.clip((g(thin,8*u)-.20)/.25,0,1)
    ink=np.maximum(cv2.dilate(thin,el(2.6*u))*(1-.72*dens),cv2.dilate(big,el(4.6*u))*(1-.35*dens))
    out=cv2.dilate(m.astype(np.uint8),el(7*u)).astype(np.float32); sil=np.clip(out-cv2.erode(m.astype(np.uint8),el(2*u)),0,1); ink=np.maximum(ink,sil)
    ink=np.clip(g(ink,.75*u)*1.25,0,1)
    rng=np.random.default_rng(3); nz=lambda s:cv2.resize(rng.standard_normal((int(H/s)+2,int(W/s)+2)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    Y,X=np.mgrid[0:H,0:W].astype(np.float32); mx,my=X+nz(70*u)*.9*u,Y+nz(70*u)*.9*u
    wash=1+.007*nz(38*u)+.008*nz(160*u)                      # lekka nierownosc farby
    # --- podstawa pod bryla ---
    caps=[J['caps'][0],J['lint'] if name[0]=='P' else J['caps'][1]]; cap=np.zeros((H,W),np.uint8); capl=np.zeros((H,W),np.uint8); side=np.zeros((H,W),np.uint8)
    for j,q in enumerate(caps):
        q=np.array(q).round().astype(np.int32); cv2.fillPoly(cap,[q],1); cv2.fillPoly(side,[q],j+1); cv2.polylines(capl,[q],True,1,max(1,int(3.4*u)),cv2.LINE_AA)
    cap=(cap>0); m0=m; m=m|cap
    hole=np.zeros((H+2,W+2),np.uint8); fl=(m*255).astype(np.uint8).copy(); cv2.floodFill(fl,hole,(0,0),255); glass=fl==0
    T=int(16*sc); slab=np.zeros((H,W),bool); mm=m.copy()
    ys=np.where(m.any(0),H-1-np.argmax(m[::-1],0),-1)
    for x in np.where(ys>0)[0]: slab[ys[x]+1:min(H,ys[x]+T),x]=True
    xs=int(np.argmax(ys)); lc,rc=np.array([.30,.32,.37]),np.array([.21,.225,.265]); sl=np.where((np.arange(W)<xs)[None,:,None],lc,rc)
    sedge=cv2.dilate(slab.astype(np.uint8),el(5*u))-cv2.erode(slab.astype(np.uint8),el(2*u)); sk=np.zeros((H,W),np.float32); sk[:,max(0,xs-int(2*u)):xs+int(2*u)+1]=1; sk*=slab
    sink=np.maximum(sedge*(cv2.dilate(slab.astype(np.uint8),el(7*u))>0),sk).astype(np.float32); sink*=(~m)
    K=np.array([.085,.062,.055])
    o_,ex,ey,ed=[np.array(J[k]) for k in('o','ex','ey','ed')]
    pr=lambda p:[float(np.dot(np.array(p)-o_,ex)*sc),float(np.dot(np.array(p)-o_,ey)*sc)]
    img=base*(lit*(1-ao)*wash)[...,None]
    cc=np.array([.40,.345,.32]); img=np.where((cap&~m0)[...,None],cc*np.where(side==1,1.,.74)[...,None],img)
    o=np.where(slab[...,None]&~m[...,None],sl,img)
    kk=np.maximum(np.maximum(ink,sink),capl*cv2.dilate((cap&~m0).astype(np.uint8),el(5*u)).astype(np.float32))
    tv=np.zeros((H,W),np.uint8); XT=888.15; tvq=[pr((XT,y,z)) for y,z in((251.7,170.7),(108.3,170.7),(108.3,90.7),(251.7,90.7))]; cv2.fillPoly(tv,[np.array(tvq).round().astype(np.int32)],1)
    alpha=((m|slab)&~(tv>0)).astype(np.float32)*(1-0); sil2=cv2.dilate((m|slab).astype(np.uint8),el(7*u))>0
    kk=kk*(1-cv2.erode(tv,el(5*u))); al2=np.maximum(alpha,np.clip(kk,0,1)*sil2)
    P3=np.dstack([o*(1-kk[...,None])+K*.8*kk[...,None],al2]).astype(np.float32); P3[...,:3]*=al2[...,None]
    P3=cv2.remap(P3,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); P3=cv2.resize(P3,(W*2//3,H*2//3),interpolation=cv2.INTER_AREA)
    al3=P3[...,3:]; rgb=np.where(al3>.004,P3[...,:3]/np.maximum(al3,.004),0); from PIL import Image
    Image.fromarray((np.dstack([rgb[...,::-1],al3]).clip(0,1)*255).round().astype(np.uint8)).save(f'{D}{name}.webp',quality=86,method=5,alpha_quality=90)
    names=sorted(LM.files,key=lambda k:(k.rstrip('0123456789'),int(''.join(c for c in k if c.isdigit()) or 0))); names.remove('ao'); names.remove('cien'); names.append('cien')
    names=[n_ for n_ in names]; cols=6; h_,w_=LM['ao'].shape; rows=-(-len(names)//cols); at=np.zeros((rows*h_,cols*w_),np.float32); sc_={}
    for i_,k_ in enumerate(names):
        a=np.clip(LM[k_],0,None); mxv=1. if k_=='cien' else float(np.clip(np.percentile(a,99.9),.05,2.2)); sc_[k_]=[i_,round(mxv,4)]; at[i_//cols*h_:(i_//cols+1)*h_,i_%cols*w_:(i_%cols+1)*w_]=np.sqrt(np.clip(a/mxv,0,1))
    at+=(np.random.default_rng(2).random(at.shape)-.5)/255*(at>0); Image.fromarray((at*255).round().clip(0,255).astype(np.uint8)).save(f'{D}{name}-swiatla.webp',quality=82,method=5)
    # dotyk: maly obraz z numerami miejsc
    T=cv2.imread(f'{D}{name}_t.png',-1)[...,2][3::6,3::6]; N_=json.load(open(f'{D}{name}_taps.json')); keep={}; tm=np.zeros_like(T)
    for q_ in [[(cx1_,292,39),(cx1_,72,39),(cx1_,72,8),(cx1_,292,8)] for cx1_ in(919.8,)]:
        fr=np.zeros((H,W),np.uint8); cv2.fillPoly(fr,[np.array([pr(p) for p in q_]).round().astype(np.int32)],1); pz=o_[0]+0; fr=fr[3::6,3::6]
    for v in np.unique(T):
        if v and N_[v-1] in('tv:salon','aquarium:salon','lamp:choinka','lamp:domki','lamp:pasek_salon','lamp:pasek_rtv','room:salon','shutter:salon','window:salon'): keep[N_[v-1]]=len(keep)+1; tm[T==v]=keep[N_[v-1]]
    surf=[i+1 for i,n__ in enumerate(N_) if n__.startswith('surface:') or n__=='lamp:pasek_rtv']; keep['lamp:szafka']=len(keep)+1; tm[(fr>0)&((T==0)|np.isin(T,surf))]=keep['lamp:szafka']
    if 'lamp:domki' in keep: tm[cv2.dilate((tm==keep['lamp:domki']).astype(np.uint8),el(9))>0]=keep['lamp:domki']
    print(name,keep,{k:int((tm==v).sum()) for k,v in keep.items()}); import base64; tb=base64.b64encode(cv2.imencode('.png',tm,[cv2.IMWRITE_PNG_COMPRESSION,9])[1]).decode()
    cx1=877.8+42; 
    vis1=lambda p:bool((lambda q,dd:0<=q[0]<W and 0<=q[1]<H and d[int(q[1]),int(q[0])]>dd-3)(pr(p),float(np.dot(np.array(p)-o_,ed))-1500))
    slots=[[pr((cx1,b1,8)),pr((cx1,b0,8)),pr((cx1,a0_,37.9)),pr((cx1,a1,37.9))] for a0_,a1,b0,b1 in((155.25,156.75,162.25,163.75),(217.25,218.75,224.25,225.75))]
    dots=[]
    if name=='s1':
        rad=lambda z:50*max(.05,1-((z-26)/139)**1.15)
        for i_ in range(130):
            z=30+127*i_/130; a_=i_*2.39996; p=(1010+np.cos(a_)*rad(z)*.99,92+np.sin(a_)*rad(z)*.99,z)
            if vis1((p[0]+2,p[1]+2,p[2]+1)): dots.append([*pr(p),i_%2])
    win=[pr((x,3,z)) for x,z in((946,230),(1215,230),(1215,0),(946,0))]
    j_=lambda o:json.loads(json.dumps(o),parse_float=lambda s_:round(float(s_),1))
    json.dump({'w':W,'h':H,'bounds':[round(float(v),1) for v in (np.where((m|slab).any(0))[0][0],np.where((m|slab).any(1))[0][0],np.where((m|slab).any(0))[0][-1],np.where((m|slab).any(1))[0][-1])],'cols':cols,'rows':rows,'maps':sc_,'tv':j_(tvq),'slots':j_(slots),'dots':j_(dots),'window':j_(win),'corner':j_([pr((1279,37,.5)),pr((1279,37,200))]),'glare':j_([pr((X_,30,Z_)) for X_,Z_ in((946,230),(1215,0))]),'tap':{'w':tm.shape[1],'h':tm.shape[0],'ids':keep,'png':tb}},open(f'{D}{name}-dane.json','w'),separators=(',',':'))
for a in sys.argv[1:]: run(a)
