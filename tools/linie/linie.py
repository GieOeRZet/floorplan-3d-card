# Styl "linie": granatowe bryły, białe krawędzie. Najpierw: bash tools/rysunek/zrob.sh. Wynik: pub/pokoj/linie_*.png
import os,cv2,json,numpy as np
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../pub/pokoj/');name='s1'
rd=lambda k:cv2.imread(f'{D}{name}_{k}.png',-1)
A,I,N,Z=[rd(k) for k in 'ainz'];H,W=A.shape[:2];u=W/2400
g=lambda i,s:cv2.GaussianBlur(i.astype(np.float32),(0,0),s);el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(max(1,int(n))|1,)*2)
J=json.load(open(D+name+'.json'));sc=J['scale'];o_,ex,ey,ed_=[np.array(J[k]) for k in('o','ex','ey','ed')]
pr=lambda p:np.array([np.dot(np.array(p)-o_,ex)*sc,np.dot(np.array(p)-o_,ey)*sc])
m=Z[...,3]>127;zz=Z[...,2::-1].astype(float)/255
d=np.where(m,(zz[...,0]+zz[...,1]/255+zz[...,2]/65025)*2000,4000).astype(np.float32);n=N[...,2::-1].astype(np.float32)/127.5-1;n[~m]=0
E=np.radians(33);up=n[...,1]*np.cos(E)+n[...,2]*np.sin(E)
caps=np.zeros((H,W),np.uint8)
for q in J['caps'][:2]:cv2.fillPoly(caps,[np.array(q).round().astype(np.int32)],1)
al=m|(caps>0);fl=(al*255).astype(np.uint8).copy();cv2.floodFill(fl,np.zeros((H+2,W+2),np.uint8),(0,0),255)
wq=np.zeros((H,W),np.uint8);cv2.fillPoly(wq,[np.array([pr((x,3,z)) for x,z in((946,230),(1215,230),(1215,0),(946,0))]).round().astype(np.int32)],1)
glass=(fl==0)|((~m)&(wq>0)&(caps==0));body=al|glass
# krawedzie: glebokosc, zalamania, granice bryl
e=np.zeros((H,W),np.float32);k=e.copy()
for s in((0,1),(1,0)):
    r=lambda a,t:np.roll(a,(s[0]*t,s[1]*t),(0,1));e=np.maximum(e,np.abs(r(d,1)+r(d,-1)-2*d));k=np.maximum(k,np.linalg.norm(r(n,1)-r(n,-1),axis=2))
i3=I[...,:3].astype(int);idd=np.zeros((H,W),bool)
for ax in(0,1):idd|=np.abs(i3-np.roll(i3,1,ax)).sum(2)>12
t=np.maximum(np.maximum(np.clip((e-1.6)/1.6,0,1),np.clip((k-.45)/.25,0,1)),idd*.55).astype(np.float32)
nb,lb,st,_=cv2.connectedComponentsWithStats((t>.3).astype(np.uint8),connectivity=8);t*=(st[lb,4]>220*u*u)|(lb==0)
dens=np.clip((g(t,8*u)-.16)/.22,0,1);t=cv2.dilate(t,el(2.4*u))*(1-.86*dens)
t=np.maximum(t,cv2.dilate((cv2.Canny(glass.astype(np.uint8)*255,50,100)>0).astype(np.float32),el(3*u)))
line=np.clip(g(t,.7*u)*1.15,0,1)
L=np.load(f'{D}{name}_swiatla.npz')
def M(k):
    a=L[k].astype(np.float32);a=cv2.resize(a,(W,W*a.shape[0]//a.shape[1]),interpolation=cv2.INTER_CUBIC);a=np.vstack([a,np.zeros((max(0,H-a.shape[0]),W),np.float32)])[:H];return np.clip(a,0,None)
hexc=lambda h:np.array([int(h[i:i+2],16) for i in(4,2,0)],np.float32)/255
la=cv2.cvtColor(A[...,:3],cv2.COLOR_BGR2GRAY).astype(np.float32)/255;tvm=np.zeros((H,W),np.uint8);cv2.fillPoly(tvm,[np.array([pr((888.15,y,z)) for y,z in((251.7,170.7),(108.3,170.7),(108.3,90.7),(251.7,90.7))]).round().astype(np.int32)],1);la[tvm>0]=.12;la=g(la,5*u)
R=[877,32,1284,364.5] # salon z src/plan.js: x0,y0,x1,y1
x0,y0,x1,y1=R;ht=260
def render(lamp,fn):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    bg=hexc('0b0d18')*np.ones((H,W,1),np.float32);c=pr(((x0+x1)/2,(y0+y1)/2,0))
    halo=np.exp(-(((xx-c[0])/(W*.42))**2+((yy-c[1]-H*.12)/(H*.27))**2));bg=bg+halo[...,None]*hexc('2c4f86')*.42
    rng=np.random.default_rng(8)
    for _ in range(26):cv2.circle(bg,(int(rng.integers(0,W)),int(rng.integers(0,H))),int(rng.integers(2,5)),(float(.75*rng.random()+.2),)*3,-1,cv2.LINE_AA)
    # podstawa: jasniejsza plyta wokol pokoju, znikajaca ku brzegom
    P=lambda q:np.array([pr(p) for p in q]).round().astype(np.int32)
    grd=np.zeros((H,W),np.float32);cv2.fillPoly(grd,[P([(x0-30,y0-30,-2),(x1+27,y0-30,-2),(x1+27,y1+27,-2),(x0-30,y1+27,-2)])],1,cv2.LINE_AA)
    bg=bg*(1-.55*grd[...,None])+hexc('3b5c93')*.55*grd[...,None]
    tone=.80+.26*np.clip(up,0,1)-.20*np.clip(n[...,0],0,1)+.05*np.clip(-n[...,0],0,1)+.42*(la-.45)
    f=hexc('66779c')*tone[...,None]
    f=f*(1-.30*np.clip(1-(yy/H),0,1)[...,None]*0)+hexc('2f62b0')*(.16*halo)[...,None]
    f=np.where((tvm>0)[...,None]&m[...,None],hexc('39476b'),f);s=lambda a:(1-np.exp(-a))*(1-.85*(tvm>0))
    lm=s(g(M('sufit'),12*u)*7)
    f=f*(1-.95*lm[...,None])+lamp*(.22+.60*tone)[...,None]*(.95*lm)[...,None]
    for keys,h,p in((['rtv%d'%i for i in range(12)],'34b6ff',1.5),(['rog%d'%i for i in range(12)],'8a6bff',.6),(['choinka'],'9cc8ff',.8),(['domki'],'ffd27a',.9),(['akwarium'],'b8ffd8',.8)):
        a=s(sum(M(q) for q in keys)*p)*.8;f=f*(1-a[...,None])+hexc(h)*(.35+.65*np.clip(tone,0,1.15))[...,None]*a[...,None]
    img=np.where(m[...,None],f,bg)
    img=np.where(((caps>0)&~m)[...,None],hexc('7d8fb8')*.95,img)
    gy=np.clip((yy-H*.15)/(H*.45),0,1);cy=hexc('35c3dc')*(1-gy[...,None])+hexc('8ff0f5')*gy[...,None]
    img=np.where(glass[...,None],cy,img)
    img=img*(1-line[...,None])+hexc('eaf1ff')*line[...,None]
    # szczeliny szafki, pasek w rogu, lampki
    for a0,a1,b0,b1 in((155.25,156.75,162.25,163.75),(217.25,218.75,224.25,225.75)):
        lay=np.zeros((H,W),np.float32);cv2.fillPoly(lay,[P([(919.8,b1,8),(919.8,b0,8),(919.8,a0,37.9),(919.8,a1,37.9)])],1,cv2.LINE_AA);img=img*(1-lay[...,None])+hexc('ff5fb0')*lay[...,None]
    q=[pr(p) for p in((1279,37,.5),(1279,37,200))];lay=np.zeros((H,W),np.float32);cv2.line(lay,tuple(int(v) for v in q[0]),tuple(int(v) for v in q[1]),1,int(5*u),cv2.LINE_AA);img=img*(1-lay[...,None])+hexc('e9e2ff')*lay[...,None]
    rad=lambda z:50*max(.05,1-((z-26)/139)**1.15)
    for i in range(130):
        z=30+127*i/130;a=i*2.39996;p=(1010+np.cos(a)*rad(z)*.99,92+np.sin(a)*rad(z)*.99,z);v=pr(p);X,Y=int(v[0]),int(v[1])
        if 0<=X<W and 0<=Y<H and d[Y,X]>float(np.dot(np.array(p)+[2,2,1]-o_,ed_))-1503:cv2.circle(img,(X,Y),int(3*u)+1,(1.,1.,1.) if i%2 else (1.,.78,.5),-1,cv2.LINE_AA)
    # bliższe sciany jak szklo: lekki nalot i biale krawedzie
    t_=9
    for q in([(x0,y1,0),(x1,y1,0),(x1,y1,ht),(x0,y1,ht)],[(x1,y0,0),(x1,y1,0),(x1,y1,ht),(x1,y0,ht)]):
        lay=np.zeros((H,W),np.float32);cv2.fillPoly(lay,[P(q)],1);ys=np.clip((yy-pr((x1,y1,ht))[1])/(ht*sc),0,1);a=(lay*(.05+.10*ys))[...,None];img=img*(1-a)+hexc('7fb0ff')*a
    seg=[];
    for h in(0,ht):
        for a,b in(((x0-t_,y1+t_),(x1+t_,y1+t_)),((x1+t_,y0-t_),(x1+t_,y1+t_))):seg.append(((*a,h),(*b,h)))
    for a,b in(((x0,y1),(x1,y1)),((x1,y0),(x1,y1))):seg.append(((*a,ht),(*b,ht)))
    for c_ in((x1+t_,y1+t_),(x0-t_,y1+t_),(x1+t_,y0-t_)):seg.append(((*c_,0),(*c_,ht)))
    q=[(x0-30,y0-30,-2),(x1+27,y0-30,-2),(x1+27,y1+27,-2),(x0-30,y1+27,-2)]
    lay=np.zeros((H,W),np.float32)
    for a,b in seg:cv2.line(lay,*[tuple(int(v) for v in pr(p)) for p in(a,b)],1,int(2.6*u),cv2.LINE_AA)
    lay*=np.where(m,.5,.9);img=img*(1-lay[...,None])+hexc('eaf1ff')*lay[...,None]
    lay=np.zeros((H,W),np.float32);cv2.polylines(lay,[P(q)],True,1,int(2*u),cv2.LINE_AA);lay*=~body;img=img*(1-.55*lay[...,None])+hexc('dbe8ff')*.55*lay[...,None]
    img=img+g(np.clip(img-.95,0,1)*body[...,None],14*u)*.30+g((cy*glass[...,None]),30*u)*.16
    o=cv2.resize((img.clip(0,1)*255).astype(np.uint8),(2000,H*2000//W),interpolation=cv2.INTER_AREA);cv2.imwrite(fn,o)
render(hexc('f3f4f2'),D+'linie_neutral.png');render(hexc('fbe7ac'),D+'linie_cieply.png')
