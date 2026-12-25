# Mapy światła całego domu: osobna na każdą encję i okno. python3 dom-swiatla.py <s1|s0> <a|b>  (a: lampy, b: paski, okna, kąty)
import os,json,cv2,numpy as np,time,sys
from embreex import rtcore_scene as rc
from embreex.mesh_construction import TriangleMesh
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../pub/dom/');name,tag=sys.argv[1:3];F=6;t0=time.time();season=name=='s1'
J=json.load(open(D+name+'.json'));taps=json.load(open(D+name+'_taps.json'));rd=lambda k:cv2.imread(f'{D}{name}_{k}.png',-1)
Z=rd('z');N=rd('n');T=rd('t');A=rd('a');H,W=Z.shape[:2];h,w=H//F,W//F
sl=(slice(3,h*F,F),slice(3,w*F,F));z=Z[sl];m=z[...,3]>127;q=z[...,2::-1].astype(float)/255;d=(q[...,0]+q[...,1]/255+q[...,2]/65025)*2000+1500
o,ex,ey,ed=[np.array(J[k]) for k in('o','ex','ey','ed')];sc=J['scale'];yy,xx=np.mgrid[0:h,0:w]
P=o+((xx*F+3.5)/sc)[...,None]*ex+((yy*F+3.5)/sc)[...,None]*ey+d[...,None]*ed;Pg=P
n=N[sl][...,2::-1].astype(float)/127.5-1;n=n[...,:1]*ex-n[...,1:2]*ey-n[...,2:3]*ed;n/=np.maximum(np.linalg.norm(n,axis=2,keepdims=True),1e-6)
n*=np.where((n*ed).sum(2)>.02,-1,1)[...,None];P=P[m];n=n[m];Q=(P+n*2.2).astype(np.float32)
tri=np.fromfile(D+name+'.geo',np.float32).reshape(-1,3,3);tri=tri[np.abs(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0])).sum(1)>1e-5]
# strop nad domem zatrzymuje swiatlo przechodzace gora scian
c_=tri.mean(1);x_,y_,z_=c_.T;tri=tri[~((z_>.8)&(z_<240)&(((y_>845)&(x_>1024.2))|((x_>1216)&(y_>651))|((y_>838)&(x_>362.5)&(x_<606))))]
sn=rc.EmbreeScene();mesh=TriangleMesh(sn,tri)
vis=lambda O,V,L:sn.run(O.astype(np.float32),V.astype(np.float32),dists=L.astype(np.float32),query='INTERSECT')<0
def pts(S,dirn=None,pw=1,near=8.,skip=2.5,soft=0.,far=1e9):
    E=np.zeros(len(P))
    for s in S:
        V=np.array(s)-P;r=np.linalg.norm(V,axis=1);V/=r[:,None];c=np.clip(((n*V).sum(1)+soft)/(1+soft),0,1)
        if dirn is not None:c=c*np.clip(-(V*np.array(dirn)).sum(1),0,1)**pw
        e=c/(r*r+near*near);i=np.where((e>2e-7)&(r<far)&(P[:,2]<259.5))[0]
        if len(i):ok=vis(Q[i],V[i],np.maximum(r[i]-skip,.1));E[i[ok]]+=e[i[ok]]
    return E/len(S)
img=lambda E:(lambda a:(a.__setitem__(m,E),a)[1])(np.zeros((h,w),np.float32))
out={}
def bulb(x,y,z,R=7):return [(x+a,y+b,z+c) for a,b,c in((R,0,0),(-R,0,0),(0,R,0),(0,-R,0),(0,0,-R))]
lamps={}
def lamp(k,S,p,**kw):
    out[k]=img(p*pts(S,near=kw.pop('near',40),skip=kw.pop('skip',14),soft=.12,far=620,**kw))
if tag=='a':
    for k,(x,y,z,R) in dict(garderoba=(146,104,196,7),lazienka=(128,384,200,8),pokoj_pn=(717,198,225,15),pokoj_pd=(191.5,745,212,10),wiatrolap=(711,712,240,16),spizarnia=(884.25,793.5,222,6),kotlownia=(484.5,720.5,200,9),wc=(884,647,238,14)).items():lamp(k,bulb(x,y,z,R),30000 if k not in('wc','spizarnia','garderoba') else 19000,skip=R+13)
    for k,ys in(('jadalnia_1',(0,)),('jadalnia_2',(-1,1))):lamp(k,[(1196,471.75+q*32,186+v) for q in ys for v in(-10,6)],13000*len(ys),skip=12)
    lamp('kuchnia_sufit',bulb(1124.75,744,180,6),16000,skip=16);lamp('kuchnia_blat',[(x,872,250) for x in(1032,1124.75,1217)],20000,dirn=(0,0,-1),skip=10)
    out['panele_pn']=img(9000*pts([(612+c*15,360,187+q*15) for c,q in((0,0),(1,0),(2,0),(2,1),(2,2),(2,3))],(0,-1,0),.6,near=22,skip=5,soft=.2,far=420))
    out['lustro_wc']=img(3000*pts([(851+30*np.cos(q),706,171+30*np.sin(q)) for q in np.arange(8)*.785],(0,-1,0),.5,near=16,skip=8,soft=.25,far=260))
    lamp('przedpokoj',[(x,472,250) for x in(377,618,858.75)],30000,dirn=(0,0,-1),pw=.8,skip=10)
    S=[]
    for t in(-.84,-.7,-.42,-.28,.28,.42,.7,.84):S+=bulb(1080+t*48,205+np.sin(t*np.pi)*9,233,7)[::2]
    lamp('salon',S,30000,skip=4)
    for k,q in dict(sypialnia_2=((381,206,178),(404,203,208)),sypialnia_1=((392,186,192),)).items():out[k]=img(15000*len(q)*pts([v for c in q for v in bulb(*c,5)],near=30,skip=14,soft=.15,far=520))
else:
    X0=877;cx1=X0+.8+42;y0,y1=72,292
    for i in range(12):
        a=y0+2+(y1-y0-4)*(i+np.array([.25,.75]))/12
        out[f'rtv{i}']=img(4200*pts([(cx1-5,y,6.6) for y in a],(0,0,-1),1,near=6,far=260)+430*pts([(cx1+7,y,1.5) for y in a],(0,0,1),.5,near=16,far=260))
        a=.5+200*(i+np.array([.25,.75]))/12
        out[f'rog{i}']=img(1500*pts([(1277.5,38.5,b) for b in a],near=9,skip=4,far=420)+2600*pts([(1262,54,b) for b in a],near=42,skip=9,soft=.2,far=420))
        a=2+255*(i+np.array([.25,.75]))/12
        out[f'pd{i}']=img(1500*pts([(347,905,b) for b in a],near=9,skip=4,far=420)+3400*pts([(332,890,b) for b in a],near=42,skip=9,soft=.2,far=420))
    yc,zc=180,130;wall=(np.abs(P[:,0]-(X0+.8))<1.6)&(P[:,1]<364);E=np.zeros(len(P))
    for s in[(yc+a*70,zc+b*39) for a,b in((-1,-1),(-1,0),(-1,1),(1,-1),(1,0),(1,1),(-.5,1),(0,1),(.5,1),(-.5,-1),(0,-1),(.5,-1))]:r=np.hypot(P[:,1]-s[0],P[:,2]-s[1]);E+=.42/(1+(r/17)**2)**1.35
    out['amb']=img(E*wall)
    out['akwarium']=img(1500*pts([(x,y,120.5) for x in(891,896,901) for y in(330,344,357)],(0,0,-1),.35,near=9,skip=1,far=300)+500*pts([(896,344,117)],near=30,skip=6,soft=.3,far=300))
    rad=lambda z:50*max(.05,1-((z-26)/139)**1.15)
    S=[(1010+np.cos(i*2.39996)*rad(zz)*1.08,92+np.sin(i*2.39996)*rad(zz)*1.08,zz) for i in range(36) for zz in[30+127*i/36]]
    out['choinka']=img(2600*pts(S,near=9,skip=1.5,soft=.25,far=400));out['domki']=img(620*pts([(X0+36,y,48) for y in(256,90)]+[(X0+27,y+k,66) for y in(256,90) for k in(-7,7)],near=8,skip=3,soft=.2,far=200))
    S=[(cx1+.6,b+(a-b)*(k/5),8+30*(k/5)) for a,b in[(156,163),(218,225)] for k in(.5,2.5,4.5)];out['szafka']=img(2600*pts(S,(1,0,0),1,near=7,skip=1.2,far=200))
    out['ekran']=img(5200*pts([(X0+9,yc+q*50,zc+v*25) for q in(-1,0,1) for v in(-1,1)],(1,0,0),1,near=26,skip=5,far=420))
    if not season:del out['choinka'],out['domki']
    def win(a0,a1,at,ax,dr,z0,z1,p):
        q=[(a0+(a1-a0)*(i+.5)/4,z0+(z1-z0)*(j+.5)/3) for i in range(4) for j in range(3)];return img(p*pts([(a,at,z) if ax else (at,a,z) for a,z in q],dr,1,near=50,skip=3,soft=.1,far=700))
    out['okno_salon']=win(946,1215,34,1,(0,1,0),0,230,21000);out['okno_sypialnia']=win(297,437,34,1,(0,1,0),0,230,13000);out['okno_pokoj_pn']=win(637,777,34,1,(0,1,0),93,230,12000);out['okno_lazienka']=win(301,421,34,0,(1,0,0),162,230,9000)
    out['okno_jadalnia']=win(426.5,517,1281,0,(-1,0,0),0,230,11000);out['okno_pokoj_pd']=win(121.5,261.5,909,1,(0,-1,0),93,230,12000);out['okno_kotlownia']=win(452.5,542.5,859,1,(0,-1,0),93,210,9000);out['okno_kuchnia']=win(1054,1194,909,1,(0,-1,0),96,230,12000)
    fr=np.where(np.abs(n[:,:1])>.8,[[0,1,0]],[[1,0,0]]);U=np.cross(fr,n);U/=np.linalg.norm(U,axis=1,keepdims=True);V_=np.cross(n,U);rng=np.random.default_rng(1);ao=np.zeros(len(P));K=56
    for k in range(K):
        r=np.sqrt((k+.5)/K);f=k*2.39996+rng.random(len(P))*6.283;ao+=~vis(Q,U*(r*np.cos(f))[:,None]+V_*(r*np.sin(f))[:,None]+n*np.sqrt(1-r*r),np.full(len(P),70.))
    a=img(1-ao/K)
    for _ in range(3):a=cv2.bilateralFilter(a,7,.12,3.)
    out['ao']=a
NN=np.dstack([img(n[:,i]) for i in range(3)]);PP=np.dstack([img(P[:,i]) for i in range(3)]);mk=cv2.blur(m.astype(np.float32),(5,5));el3=np.ones((3,3),np.uint8);KK=[]
for dy in(-2,-1,0,1,2):
    for dx in(-2,-1,0,1,2):
        r=lambda q:np.roll(q,(dy,dx),(0,1));KK.append((dy,dx,np.exp(-(dx*dx+dy*dy)/2.6)*m*r(m)*((NN*r(NN)).sum(2)>.93)*(np.abs((NN*(PP-r(PP))).sum(2))<1.5)))
Ws=sum(k[2] for k in KK)
for k in out:
    a=out[k]
    if k!='ao':a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,el3);a=np.where(Ws>0,sum(c*np.roll(a,(dy,dx),(0,1)) for dy,dx,c in KK)/np.maximum(Ws,1e-6),a)
    out[k]=np.where(m,a,cv2.blur((a*m).astype(np.float32),(5,5))/np.maximum(mk,.03)).astype(np.float32)
np.savez(f'{D}{name}_{tag}.npz',**out);print(tag,round(time.time()-t0),'s',{k:round(float(np.percentile(v[m],99.5)),2) for k,v in out.items()})
