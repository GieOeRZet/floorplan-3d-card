# mapy swiatla pokoju: kazde zrodlo osobno, cienie z prawdziwej geometrii (embree)
import os,sys,json,cv2,numpy as np,time
from embreex import rtcore_scene as rc
from embreex.mesh_construction import TriangleMesh
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../pub/pokoj/'); name=sys.argv[1]; season=name=='s1'; F=5; t0=time.time()
J=json.load(open(D+name+'.json')); taps=json.load(open(D+name+'_taps.json')); rd=lambda k:cv2.imread(f'{D}{name}_{k}.png',-1)
Z=rd('z');N=rd('n');A=rd('a');T=rd('t'); H,W=Z.shape[:2]; h,w=H//F,W//F
sl=(slice(2,h*F,F),slice(2,w*F,F)); z=Z[sl]; m=z[...,3]>127; q=z[...,2::-1].astype(np.float64)/255; d=(q[...,0]+q[...,1]/255+q[...,2]/65025)*2000+1500
o,ex,ey,ed=[np.array(J[k]) for k in('o','ex','ey','ed')]; sc=J['scale']; yy,xx=np.mgrid[0:h,0:w]
P=o+((xx*F+2.5)/sc)[...,None]*ex+((yy*F+2.5)/sc)[...,None]*ey+d[...,None]*ed
n=N[sl][...,2::-1].astype(np.float64)/127.5-1; n=n[...,:1]*ex-n[...,1:2]*ey-n[...,2:3]*ed; n/=np.maximum(np.linalg.norm(n,axis=2,keepdims=True),1e-6)
P=P[m]; n=n[m]; Q=(P+n*.6).astype(np.float32); print('punkty',len(P))
tri=np.fromfile(D+name+'.geo',np.float32).reshape(-1,3,3); tri=tri[np.abs(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0])).sum(1)>1e-5]
tri=tri[~((tri[:,:,0].min(1)>1283)|(tri[:,:,1].min(1)>366))]
sn=rc.EmbreeScene(); mesh=TriangleMesh(sn,tri)
def vis(O,V,L):      # 1 = droga wolna
    r=sn.run(O.astype(np.float32),V.astype(np.float32),dists=L.astype(np.float32),query='INTERSECT'); return (r<0)
def pts(S,dirn=None,pw=1,near=8.,skip=2.5,soft=.0,mask=None):
    """suma od punktow: cos/r2, opcjonalnie lampa kierunkowa cos^pw"""
    E=np.zeros(len(P))
    for s in S:
        V=np.array(s)-P; r=np.linalg.norm(V,axis=1); V/=r[:,None]; c=(n*V).sum(1); c=np.clip((c+soft)/(1+soft),0,1)
        if dirn is not None: c=c*np.clip(-(V*np.array(dirn)).sum(1),0,1)**pw
        e=c/(r*r+near*near); i=np.where(e>1e-7)[0]
        if not len(i): continue
        ok=vis(Q[i],V[i],np.maximum(r[i]-skip,.1)); E[i[ok]]+=e[i[ok]]
    return E/len(S)
def img(E): a=np.zeros((h,w),np.float32); a[m]=E; return a
out={}; rng=np.random.default_rng(1)
X0=877; cx1=X0+.8+42; y0,y1=72,292
# pasek pod szafka: 12 odcinkow, pierwszy od okna
for i in range(12):
    a=y0+2+(y1-y0-4)*(i+np.array([.17,.5,.83]))/12
    out[f'rtv{i}']=img(4200*pts([(cx1-5,y,6.6) for y in a],(0,0,-1),1,near=5)+430*pts([(cx1+7,y,1.5) for y in a],(0,0,1),.5,near=16))
# pasek w rogu: 12 odcinkow od dolu; swieci w rog, sciany oddaja reszte
for i in range(12):
    a=.5+200*(i+np.array([.25,.75]))/12
    out[f'rog{i}']=img(1500*pts([(1277.5,38.5,b) for b in a],near=9,skip=4)+2600*pts([(1262,54,b) for b in a],near=42,skip=9,soft=.2))
# dwie szczeliny w szafce (1,5 cm), swiatlo wychodzi do przodu
S=[(cx1+.6,b+(a-b)*(k/5),8+30*(k/5)) for a,b in[(156,163),(218,225)] for k in(.5,1.5,2.5,3.5,4.5)]
out['szafka']=img(2600*pts(S,(1,0,0),1,near=7,skip=1.2))
# Ambilight: lewa, gora, prawa, dol
yc,zc,tw,th=180,130,145,83
def rim(a,b): return [(X0+5,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for t in(.1,.3,.5,.7,.9)]
L,R_=yc+tw/2-2,yc-tw/2+2; B,Tt=zc-th/2+2,zc+th/2-2
wall=np.abs(P[:,0]-(X0+.8))<1.6
for k,(a,b) in {'amb0':((L,B),(L,Tt)),'amb1':((L,Tt),(R_,Tt)),'amb2':((R_,Tt),(R_,B)),'amb3':((R_,B),(L,B))}.items():
    E=np.zeros(len(P))
    for s in rim(a,b): r=np.hypot(P[:,1]-s[1],P[:,2]-s[2]); E+=.42/(1+(r/17)**2)**1.35
    out[k]=img(E*wall+1500*pts([(X0+16,s[1]+(s[1]-yc)*.12,s[2]+(s[2]-zc)*.2) for s in rim(a,b)],near=30,skip=8,soft=.2)*~wall)
out['ekran']=img(5200*pts([(X0+9,yc+u*50,zc+v*25) for u in(-1,0,1) for v in(-1,1)],(1,0,0),1,near=26,skip=5))
# akwarium: profil 16x35 nad zbiornikiem, swieci w dol
zl=84+38-1.5; _t=T[sl][...,2][m]; _aq=np.isin(_t,[taps.index('aquarium:salon')+1]); _g=A[sl][...,:3][m].astype(float); _leaf=_aq&(_g[:,1]>_g[:,2]*1.25)&(_g[:,1]>_g[:,0]*1.25); out['akwarium']=img(1500*pts([(x,y,zl) for x in(891,896,901) for y in(330,337,344,351,357)],(0,0,-1),.35,near=9,skip=1)+500*pts([(896,344,zl-3)],near=30,skip=6,soft=.3)+1.5*_leaf)
if season:
    tx,ty,tr,tz=1010,92,50,165; rad=lambda z:tr*max(.05,1-((z-26)/(tz-26))**1.15)
    S=[(tx+np.cos(i*2.39996)*rad(zz)*1.08,ty+np.sin(i*2.39996)*rad(zz)*1.08,zz) for i in range(44) for zz in[30+(tz-38)*i/44]]
    out['choinka']=img(2600*pts(S,near=9,skip=1.5,soft=.25))
    out['domki']=img(620*pts([(X0+36,y,48) for y in(292-36,72+18)]+[(X0+27,y+k,66) for y in(292-36,72+18) for k in(-7,7)],near=8,skip=3,soft=.2))
# lampa sufitowa: cztery klosze
Lx,Ly=1080,205; zr=260-13; S=[]
for t in(-.84,-.7,-.42,-.28,.28,.42,.7,.84): S+=[(Lx+t*48+a,Ly+np.sin(t*np.pi)*9+b,zr-14+c) for a,b,c in((7,0,0),(-7,0,0),(0,7,0),(0,-7,0),(0,0,-13))]
out['sufit']=img(30000*pts(S,near=40,skip=3,soft=.12))
out['jadalnia']=img(17000*pts([(1196,471.75+k*32,186+v) for k in(-1.2,-.8,-.2,.2,.8,1.2) for v in(-13,-4,4,13)],near=30,skip=3,soft=.1))
# okno tarasowe: swiatlo dzienne wchodzi do srodka
S=[(946+269*(i+.5)/7,34,230*(j+.5)/5) for i in range(7) for j in range(5)]
out['okno']=img(21000*pts(S,(0,1,0),1,near=45,skip=3,soft=.1))
# przyslonieta okolica (AO) i cien rysunkowy z gory z lewej
def frame(n): 
    a=np.where(np.abs(n[:,:1])>.8,[[0,1,0]],[[1,0,0]]); u=np.cross(a,n); u/=np.linalg.norm(u,axis=1,keepdims=True); return u,np.cross(n,u)
U,V_=frame(n); ao=np.zeros(len(P)); K=110
for k in range(K):
    r=np.sqrt((k+.5)/K); f=k*2.39996+rng.random(len(P))*6.283; dv=U*(r*np.cos(f))[:,None]+V_*(r*np.sin(f))[:,None]+n*np.sqrt(1-r*r)
    Lr=np.full(len(P),70.); hit=~vis(Q,dv,Lr); ao+=hit
_a=img(1-ao/K)
for _ in range(3): _a=cv2.bilateralFilter(_a,7,.09,3.)
out['ao']=_a
sun=np.array([.42,.62,1.25]); sun/=np.linalg.norm(sun); sh=np.zeros(len(P))
for k in range(12):
    dv=sun+rng.normal(0,.035,3); dv/=np.linalg.norm(dv); sh+=vis(Q,np.tile(dv,(len(P),1)),np.full(len(P),150.))
out['cien']=img(sh/12)
aoM=out['ao']
for k in out:
    if k not in('ao','cien'): out[k]=out[k]+.30*out[k][m].mean()*aoM
# wygladzenie szumu z poszanowaniem krawedzi, wypelnienie poza bryla
ref=(np.dstack([img(n[:,i]) for i in range(3)])*.5+.5).astype(np.float32)
for k in('ao','cien'): out[k]=cv2.medianBlur(out[k].astype(np.float32),3)
NN=np.dstack([img(n[:,i]) for i in range(3)]); PP=np.dstack([img(P[:,i]) for i in range(3)])
def gladko(a):          # rozmycie tylko w obrebie tej samej plaszczyzny
    A_=np.zeros_like(a); W_=np.zeros_like(a)
    for dy in(-2,-1,0,1,2):
        for dx in(-2,-1,0,1,2):
            r=lambda q:np.roll(q,(dy,dx),(0,1)); w=np.exp(-(dx*dx+dy*dy)/2.6)*m*r(m)*((NN*r(NN)).sum(2)>.93)*(np.abs((NN*(PP-r(PP))).sum(2))<1.5)
            A_+=w*r(a); W_+=w
    return np.where(W_>0,A_/np.maximum(W_,1e-6),a).astype(np.float32)
el3=np.ones((3,3),np.uint8)
for k in out:
    if k not in('ao','cien'): out[k]=gladko(cv2.morphologyEx(out[k].astype(np.float32),cv2.MORPH_CLOSE,el3))
mk=cv2.blur(m.astype(np.float32),(5,5))
for k in out:
    a=out[k] if k in('ao','cien') else cv2.bilateralFilter(out[k],5,.05,2.); f=cv2.blur(a*m,(5,5))/np.maximum(mk,.03); out[k]=np.where(m,a,f).astype(np.float32)
np.savez(D+name+'_swiatla.npz',**out)
np.save(D+name+'_P.npy',img(P[:,0]).astype(np.float32))
print(name,round(time.time()-t0,1),'s',{k:round(float(np.percentile(v[m],99.5)),2) for k,v in out.items()})
