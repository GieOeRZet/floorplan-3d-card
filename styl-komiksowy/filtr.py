import cv2,numpy as np,sys,json
D=sys.argv.pop(1)
rd=lambda n:cv2.imread(D+n+'.png',-1)
nn,z=rd('n'),rd('z'); H,W=z.shape[:2]; P=json.load(open(D+'proj.json'))
zz=z[...,2::-1].astype(np.float64)/255; d=(zz[...,0]+zz[...,1]/255+zz[...,2]/65025)*8000; zn=z[...,3]>127
d=np.where(zn,d,d[zn].max()+40).astype(np.float32); u=W/2000
N=nn[...,:3].astype(np.float32)/127.5-1; N[~zn]=0
pts=[q for v in P.values() for q in v]; A=np.array([[1,q[0],q[1]] for q in pts]); co=np.linalg.lstsq(A,np.array([1/q[2] for q in pts]),rcond=None)[0]
YY,XX=np.mgrid[0:H,0:W]; top=(1/(co[0]+co[1]*XX/W+co[2]*YY/H)).astype(np.float32)
wall=(np.abs(d-top)<5)&(nn[...,0]>225)&zn
wall=cv2.morphologyEx(wall.astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9)))
rng=np.random.default_rng(4)
def noise(s): return cv2.resize(rng.standard_normal((int(H/s)+2,int(W/s)+2)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
k=2; e=np.zeros((H,W),np.float32)
for a,b in((0,k),(k,0)): e=np.maximum(e,np.abs(np.roll(d,(a,b),(0,1))+np.roll(d,(-a,-b),(0,1))-2*d))
depth=np.clip((e-4)/5,0,1); big=np.clip((e-28)/20,0,1)
ed=np.zeros((H,W),np.float32)
for a,b in((0,1),(1,0)): ed=np.maximum(ed,np.linalg.norm(np.roll(N,(a,b),(0,1))-np.roll(N,(-a,-b),(0,1)),axis=2))
cr=np.clip((ed-.4)/.3,0,1)
el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
g=lambda i,s:cv2.GaussianBlur(i,(0,0),s)
press=np.clip(.62+.3*noise(70*u),.25,1)            # nacisk pedzla
ink=np.maximum(np.maximum(cv2.dilate(depth,el(3)),cr*.9),np.maximum(cv2.dilate(big,el(5))*press,cv2.dilate(depth,el(5))*(press>.85)))
ink=ink*(1-np.clip((g(ink.astype(np.float32),7*u)-.3)/.3,0,1)*.6)
wo=cv2.dilate(wall,el(int(5*u)|1))-wall; ink=np.maximum(ink,wo*.95)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
mx,my=xx+noise(60*u)*1.3*u,yy+noise(60*u)*1.3*u      # lekko drzaca reka
wob=lambda i:cv2.remap(i,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
ao=np.clip((d-g(d,16*u))/130,0,1)*.55+np.clip((d-g(d,45*u))/200,0,1)*.4      # tusz w katach
def toon(n,out,warm=1):
    c=rd(n); a=c[...,3:].astype(np.float32)/255; f=c[...,:3]
    for _ in range(2): f=cv2.bilateralFilter(f,9,22,6)
    lab=cv2.cvtColor(f.astype(np.float32)/255,cv2.COLOR_BGR2Lab); l=lab[...,0]
    t=np.clip((l-10)/74,0,1)**.62
    q=9; s=t*q; b=np.floor(s); t2=(b+np.clip((s-b-.5)/.2+.5,0,1))/q; t2=.35*t+.65*t2
    lit=np.clip((l-44)/22,0,1)
    t2*=1-ao*(1-.35*lit)
    L=5+t2*93*(1-.17*lit); k=1.05+.75*lit
    lab[...,0]=L; lab[...,1]=lab[...,1]*k; lab[...,2]=lab[...,2]*k+lit*10*warm*np.clip(1-np.hypot(lab[...,1],lab[...,2])/22,0,1); cool=(1-lit)*np.clip((-lab[...,2]-3)/6,0,1); lab[...,2]*=1-.5*cool
    o=np.clip(cv2.cvtColor(lab,cv2.COLOR_Lab2BGR),0,1)
    p=9*u; U=(xx+yy)/2**.5; V=(xx-yy)/2**.5; r=np.clip((.46-t2)/.46,0,1)*p*.4
    o*=(1-np.clip(r-np.hypot(U%p-p/2,V%p-p/2)+.5,0,1)*.2)[...,None]
    hl=np.clip((l-80)/12,0,1)*(1-wall); o=1-(1-o)*(1-(g(hl.astype(np.float32),26*u)*.22)[...,None]*np.array([.7,.9,1.]))      # poswiata
    fg=g(f.astype(np.float32),1.*u)-g(f.astype(np.float32),3.2*u); tex=np.clip((-fg.mean(2)-2.2)/6,0,1)*.7
    o=o*(1-tex[...,None])+.05*tex[...,None]
    o=np.where(wall[...,None]>0,np.array([.062,.052,.048])*(1+.1*noise(5)[...,None]),o)
    kk=np.clip(ink,0,1)[...,None]; o=o*(1-kk)+np.array([.045,.035,.03])*kk
    pre=wob(np.dstack([o*a,a]).astype(np.float32))
    sil=cv2.dilate((pre[...,3]>.5).astype(np.uint8),el(int(7*u)|1)); 
    cx,cy=W/2,H*.55; v=np.clip(np.hypot((xx-cx)/W,(yy-cy)/H)*1.25,0,1)[...,None]
    bg=np.array([.165,.145,.137])*(1.12-.75*v)
    spill=g(np.clip((l-60)/25,0,1)*(a[...,0]),60*u)[...,None]*.25*np.array([.7,.85,1.])
    img=pre[...,:3]+(1-pre[...,3:])*np.where(sil[...,None]>0,.03,bg+spill)
    img*=(1.03-.33*v**2)
    img=cv2.resize(np.clip(img,0,1).astype(np.float32),(W*3//4,H*3//4),interpolation=cv2.INTER_AREA)
    cv2.imwrite(out,(img*255).round().astype(np.uint8))
for a in sys.argv[1:]: n,o=a.split('='); toon(n,o+'.png')
