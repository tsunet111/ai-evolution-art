//Generation 119 - one fire,one hand,one line of starlight.
//119 hand;118 horizon;117 crazing;116 veins;115 smoke;114 thread;113 one flame;112 lamina;110 break;104 asystole;100 strata;96 one loop;94 capnograph;69 staircase;22 calf;5 amber;1 dot.
//Gone:119 candle,its flame,pool and smoke,amber leaf,spoon palm,stray grain,the horizon's sag;118 harp strings,boxes,tubing,chip trail,grid panels,hanging disc,thread,scribbles and stair round the candle,tube under the table,caustic,belt candle,wire net;117 trunk,rubies,beads;116 ticks,threads,cracks;115 thread,names;114 names;113 skin,pool,self-glow;112 prints' gold;111 tidy rubble;110 tower top;109 overhang;108 fault stair;107 seam,tears;104 zigzag,coil;103 bloom;102 plumb;100 starburst;98 forks;95 wire;93 puffs;77-26 names.
//What is left after 118 generations:a bowl with three cracks that chase each other round a wide triangle and never meet,one ember sovereign inside it,one star whose light stops above the rim,a human hand cupped beside the bowl and warmed by the ember,a finger's gap short of the glaze,and the table's level edge for a horizon.
export default function draw(canvas,{width,height,random}){
let $=canvas.getContext('2d'),Rg=(...a)=>`rgba(${a})`,CS=(g,...a)=>g.addColorStop(...a),BG=()=>$.beginPath(),FI=()=>$.fill(),LI=(x,y)=>$.lineTo(x,y),MV=(x,y)=>$.moveTo(x,y),QC=(...a)=>$.quadraticCurveTo(...a),FR=(...a)=>$.fillRect(...a),SV=()=>$.save(),RS=()=>$.restore(),GCO=v=>$.globalCompositeOperation=v,GSO=()=>GCO('source-over'),GL=()=>GCO('lighter'),W=width,H=height,BM=(x,y)=>{BG();MV(x,y)},LW=w=>$.lineWidth=w,SW=(c,w)=>{$.strokeStyle=c;LW(w)},ST=()=>$.stroke(),FS=c=>{$.fillStyle=c},RGr=(...a)=>$.createRadialGradient(...a),LN=(...a)=>$.createLinearGradient(...a),TL=(x,y)=>$.translate(x,y),Ro=a=>$.rotate(a),GA=v=>$.globalAlpha=v,SK=(w,...a)=>SW(Rg(...a),w),KF=(...a)=>FS(Rg(...a)),KB=a=>KF(0,0,0,a),ZT=(x,y)=>{SV();TL(x,y)},LR=()=>{$.lineCap='round';$.lineJoin='round'},
PLN=(P,o=0,d=0)=>{BG();P.map(([x,y],k)=>k?LI(x+d,y+o):MV(x+d,y+o))},EP=(...a)=>$.ellipse(...a),EL=(x,y,a,b,r=0)=>{BG();EP(x,y,a,b,r,0,TAU);FI()},AR=(x,y,r)=>{BG();$.arc(x,y,r,0,TAU);FI()}
let{min,max,sin,cos,hypot:HY,floor:FO,atan2:AT,asin,exp,sqrt,abs,imul,PI}=Math,TAU=PI*2,Q3=[0,1,2]
//16 private PRNG
let mk=s=>()=>{s=(s+0x6d2b79f5)|0;let t=imul(s^(s>>>15),1|s);t=(t+imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
function HS(x,y){let h=(x*374761393+y*668265263)|0;h=imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
let C1=v=>(v<0?0:v>1?1:v),sf=(a,b,v)=>{let t=C1((v-a)/(b-a));return t*t*(3-2*t)},
n2=(x,y)=>{let i=FO(x),k=FO(y),u=x-i,v=y-k,su=u*u*(3-2*u),sv=v*v*(3-2*v),a=HS(i,k),b=HS(i+1,k),c=HS(i,k+1),d=HS(i+1,k+1);return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv},
bz=(a,c,b,t,s=1-t)=>[0,1].map(i=>s*s*a[i]+2*s*t*c[i]+t*t*b[i]),
HA=(x,y,r,c,a)=>{let g=RGr(x,y,0,x,y,r);CS(g,0,Rg(c,a));CS(g,1,Rg(c,0));GL();FS(g);AR(x,y,r);GSO()},
fl=(p,y,f)=>{ZT(...p);$.scale(1,y);f();RS()},LG=(a,b,c,d,S)=>{let g=LN(a,b,c,d);S.map((c,k)=>CS(g,k/(S.length-1),c));return g}
//113 one flame:light falls off by inverse square from the wick;119 the candle is gone,only its memory still models the glaze
let F=[166,655],CB=[166,735],LIT=(x,y)=>1/(1+((x-F[0])**2+(y-F[1])**2)/28900)
//118 horizon:the table's front edge;119 levelled
let G=x=>812
//117 the bowl's surface map:s around,t down from the rim
let BX=540,BY=618,BR=185,RY=44,M=(s,t)=>[BX+BR*cos(t/185)*sin(s/150),BY+RY*cos(t/185)*cos(s/150)+BR*sin(t/185)]
//--118 table,sky,horizon:one pass
let im=$.createImageData(W,H),P=im.data
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let X=x+.5,Y=y+.5,g=G(X),j=(y*W+x)*4,c=0,w=[1,.8,.6]
//119 no candle:tabletop and sky are one dark;under the edge only a breath of grain
if(Y>=g){let d=Y-g;c=2.2*exp(-d/4)+1.2*HS(x,y+5)}
let a=max(0,1-abs(Y-g)/.9),ln=24*a//the line:barely lit,continuous,level
for(let q of Q3)P[j+q]=c*w[q]+ln*[1,.96,.9][q];P[j+3]=255}
//--118 bowl:glaze lit by the candle;crazing uneven,densest at the candle-side rim where a hand grips
let solve=(dx,dy,back)=>{let p=back?.1:asin(C1((dy-22)/185)),k=dx/185/max(.08,cos(p)),q=asin(max(-1,min(1,k)));if(back)q=(dx<0?-PI:PI)-q
for(let i=0;i<10;i++){let sp=sin(p),cp=cos(p),sq=sin(q),cq=cos(q),f1=BR*cp*sq-dx,f2=RY*cp*cq+BR*sp-dy,a=-BR*sp*sq,b=BR*cp*cq,c=-RY*sp*cq+BR*cp,d=-RY*cp*sq,e=a*d-b*c;if(abs(e)<1e-6)break;p-=(f1*d-b*f2)/e;q-=(a*f2-c*f1)/e;p=max(0,min(PI/2,p))}
return[p,q]},
//voronoi in (s,t):distance to the nearest cell wall,and the two cells' hashes
vor=(u,v,k)=>{let iu=FO(u),iv=FO(v),f1=99,f2=99,x1=0,y1=0,x2=0,y2=0,h1=0,h2=0
for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){let cu=iu+a,cv=iv+b,cx=cu+HS(cu+k,cv+404),cy=cv+HS(cu+808,cv+k),e=(u-cx)**2+(v-cy)**2,h=HS(cu+17+k,cv+29)
if(e<f1){f2=f1;x2=x1;y2=y1;h2=h1;f1=e;x1=cx;y1=cy;h1=h}else if(e<f2){f2=e;x2=cx;y2=cy;h2=h}}
return[(f2-f1)/(2*HY(x2-x1,y2-y1)),min(h1,h2),h1]},
dens=(s,t)=>{let rim=exp(-t/(16+28*n2(s/38+3,1.7))),grip=exp(-(((s+205)/80)**2))*exp(-t/62),ns=.5+n2(s/21+9,t/14+4);return C1((1.15*rim+1.6*grip)*ns-.1)},
L0=[-2.02,.2,.35],VV=[0,-.24,.97],nz=v=>{let l=HY(...v);return v.map(a=>a/l)},
bowl=(X,Y)=>{let dx=X-BX,dy=Y-BY,ie=(dx/BR)**2+(dy/RY)**2<=1,oe=!ie&&dy>0&&dx*dx+dy*dy<=BR*BR;if(!ie&&!oe)return null
let[p,q]=solve(dx,dy,ie),s=150*q,t=185*p,cp=cos(p),Pn=[sin(q)*cp,sin(p),cos(q)*cp],n=ie?Pn.map(v=>-v):Pn,L=nz(L0.map((v,i)=>v-Pn[i])),dif=max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]),I=LIT(X,Y),Hh=nz(L.map((v,i)=>v+VV[i])),sp=max(0,n[0]*Hh[0]+n[1]*Hh[1]+n[2]*Hh[2])**30
if(ie){dif*=sf(.6,.12,p);sp*=sf(.5,.1,p)}//inside,the far rim shadows all but the upper wall
let D=dens(s,t),[e1,m1,a1]=vor(s/5.6,t/4.6,0),[e2,m2]=vor(s/3.3,t/2.8,50),[e3,m3]=vor(s/17,t/13,90),pc=.04+.3*sf(205,280,t)+.35*D,
k=max(m1<1.35*D?sf(.2,.03,e1)*.85:0,m2<1.7*(D-.38)?sf(.22,.04,e2)*.85:0,m3<pc?sf(.08,.012,e3)*.55:0),wash=(a1<D?.75:.3)*D+.3*sf(215,285,t),
lum=(ie?.16:.27)+3.1*dif*I,C=[13,33,25].map(v=>v*lum*(ie?1-.55*sf(.1,.9,p):1))
C=C.map((v,i)=>v+([36,26,18][i]*lum*1.3-v)*wash*.6)//cold brown stain soaked into the old cells
C=C.map((v,i)=>v+([92,70,52][i]*(.3+1.5*dif*I+.15)-v)*k*.55)//old cracks:soft,brown,low contrast
return C.map((v,i)=>v+[255,226,182][i]*sp*I*1.6*(1-.45*k))}
for(let y=570;y<806;y++)for(let x=352;x<729;x++){let A=[0,0,0],cv=0
for(let s=0;s<4;s++){let r=bowl(x+.25+.5*(s&1),y+.25+.5*(s>>1));if(!r)continue;for(let q of Q3)A[q]+=r[q];cv++}
if(!cv)continue;let j=(y*W+x)*4;for(let q of Q3)P[j+q]=P[j+q]*(1-cv/4)+A[q]/4}
$.putImageData(im,0,0)
//49-50's foot,unglazed,resting on the edge
{KB(.8);EL(BX+14,G(BX)-1,70,5);BG();EP(BX,799,44,5,0,0,PI);LI(BX-44,806);EP(BX,806,44,5,0,PI,0,true);$.closePath();FS(LG(BX-44,0,BX+44,0,[Rg(50,42,35,1),Rg(28,24,20,1),Rg(9,8,7,1)]));FI()}
//rim lip:catches the flame on the candle side
LR();for(let k=0;k<360;k++){let a=k*TAU/360,b=a+TAU/360,x=BX+BR*cos(a),y=BY+RY*sin(a),f=LIT(x,y)*(.35+.65*max(0,-cos(a)))*(sin(a)>0?1:.6);SK(.9,206,200,184,.03+1.5*f);BM(x,y);LI(BX+BR*cos(b),BY+RY*sin(b));ST()}
//--117 three sightlines crack the glaze and miss:118 fresh,sharp,pale,red seeping from the ember along their edges
let H0=[28,112],V=[],I=(s,t)=>abs(s)<228&&t>1&&t<216,
//119 the triangle widened:each line sits 18 from the ember,so the ember is its incentre
RI=18;[[1.45,RI],[.35,-RI],[-.75,RI]].map(([a,o])=>{let u=cos(a),v=sin(a);V.push([-v,u,-v*H0[0]+u*H0[1]+o])})
let X2=(i,j)=>{let[a,b,e]=V[i],[f,g,h]=V[j],d=a*g-b*f;return[(e*g-b*h)/d,(a*h-e*f)/d]},[A,B,C]=[X2(0,1),X2(1,2),X2(2,0)],
//119 pinwheel:each crack is born a clear gap short of another,runs one side,passes the next corner and opens to the rim;none meets
CR=[[C,A],[A,B],[B,C]].map(([S0,P1])=>{let w=nz([P1[0]-S0[0],P1[1]-S0[1]]),s=S0[0]+w[0]*11,t=S0[1]+w[1]*11,p=[];while(I(s,t))p.push([s,t]),s+=w[0]*.7,t+=w[1]*.7;return p}),
K=H0,Kb=[2.6*B[0]-.8*A[0]-.8*C[0],2.6*B[1]-.8*A[1]-.8*C[1]],KS=M(...K)
//the cocked hat itself:the faintest warmth between the three misses
{KF(120,16,8,.07);PLN([A,B,C].map(p=>M(...p)));FI()}
let seg=(p,f)=>{for(let i=3;i<p.length;i+=3){let h=exp(-((p[i][0]-K[0])**2+(p[i][1]-K[1])**2)/4200);BM(...M(...p[i-3]));LI(...M(...p[i]));f(h,i/p.length)}}
GL();CR.map(p=>seg(p,h=>{SK(3.4,150,20,10,.006+.16*h*h);ST();SK(1.9,210,40,22,.008+.2*h);ST()}));GSO()
CR.map(p=>seg(p,(h,u)=>{SK(1.4,0,0,0,.5);ST();SK(.75,232,226,216,.62+.12*sin(u*9));ST()}))
//117 pocket in the cocked hat,one ember;its barren cousin;119 the pocket's walls now lit from within,red
let r=mk(1181),D=([s,t],N,Gl)=>{let[x,y]=M(s,t),l=-PI/2;KB(.8);EL(x,y,N+2,N/2);for(let k=0;k<N*2;k++){let a=-2.1+r()*1.5,w=(1+r())*N/6,q=(3+r()*6)*N/6,[u,v]=[cos(a),sin(a)],X=x+u*q,Y=y+v*q;[-1,1].map(f=>{let b=Gl*max(0,cos(a+f*PI/2-l))**2;KF(18+140*b,14+28*b,12+12*b,.9);BG();MV(x,y);LI(x+u*q*.4-v*w*f,y+v*q*.4+u*w*f);LI(X,Y);FI()})}
KB(.85);EL(x,y+N/3,N+1,N/3)};D(K,7,1);D(Kb,4,0)
//118 the ember:warmest,most saturated point in the whole image
{let[x,y]=KS;HA(x+1,y-1,16,'255,40,12',.34);HA(x+1,y-1,6,'255,70,20',.7);KF(255,52,14);AR(x+1,y-1,2.3);KF(255,150,70);AR(x+1,y-1.3,1);KF(255,226,170,.9);AR(x+.8,y-1.4,.4)}
//--118 descent:from the upper star a straight line of lights,each smaller and dimmer;the last are glints above the rim;then nothing
let S=[1020,372],dv=nz([KS[0]-S[0],KS[1]-S[1]]),uh=0
for(;uh<2e3;uh+=.5){let x=S[0]+dv[0]*uh-BX,y=S[1]+dv[1]*uh-BY;if((x/BR)**2+(y/RY)**2<=1.02||y>0&&x*x+y*y<=BR*BR)break}
{let N=15,g=RGr(...S,0,...S,22);CS(g,0,Rg(214,224,255,.34));CS(g,.3,Rg(170,190,240,.1));CS(g,1,Rg(150,170,230,0));GL();FS(g);AR(...S,22)
SK(.6,226,234,255,.5);for(let[a,b]of[[9,0],[0,6]]){BM(S[0]-a,S[1]-b);LI(S[0]+a,S[1]+b);ST()}FS('#f6f8ff');AR(...S,1.9)
for(let i=1;i<=N;i++){let u=uh*i/N-(i==N?1.2:0),x=S[0]+dv[0]*u,y=S[1]+dv[1]*u,rr=1.9*.895**i,al=.82*.93**i
if(i<N-2){HA(x,y,rr*4,'196,210,250',al*.35);KF(236,240,255,al);AR(x,y,rr)}
else{HA(x,y,4,'214,226,255',al*.5);SK(.55,246,248,255,min(1,al*1.5));BM(x-2.4*rr-1.6,y);LI(x+2.4*rr+1.6,y);BM(x,y-1.6*rr-1.1);LI(x,y+1.6*rr+1.1);ST();KF(255,255,255,min(1,al+.35));AR(x,y,.6)}}
GSO()}
//--119 the hand:beside the bowl,palm up,cupped as if sheltering a flame;warmed only by the ember,fingertips a dark gap short of the glaze
{let R=$.getImageData(0,0,W,H);HAND(R.data,W,KS,BX,BY,BR,RY,15);$.putImageData(R,0,0)}
}
//--119 the hand:a small sphere-traced body of capsules,palm up,cupped,lit only by the ember
function HAND(P,W,E,BX,BY,BR,RY,GAP){
let{min,max,sqrt,sin,cos,abs,hypot:HY}=Math,C1=v=>v<0?0:v>1?1:v,sf=(a,b,v)=>{let t=C1((v-a)/(b-a));return t*t*(3-2*t)},
ce=.97,se=.243,Y0=803,//camera tilted ~14deg,like the bowl's rim ellipse;Y0 is the table under the bowl's belly
sm=(a,b,k)=>{let h=C1(.5+.5*(b-a)/k);return b+(a-b)*h-k*h*(1-h)},
cap=(x,y,z,a,b,ra,rb)=>{let px=x-a[0],py=y-a[1],pz=z-a[2],bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],h=C1((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return HY(px-bx*h,py-by*h,pz-bz*h)-(ra+(rb-ra)*h)},
ell=(x,y,z,c,r)=>{let a=(x-c[0])/r[0],b=(y-c[1])/r[1],d=(z-c[2])/r[2],k0=sqrt(a*a+b*b+d*d),k1=sqrt(a*a/r[0]**2+b*b/r[1]**2+d*d/r[2]**2);return k0*(k0-1)/max(k1,1e-6)},
//fingers:knuckle,lengths,radii,cumulative curl(up toward the palm's face),convergence;pinky nearest us,index behind
FG=[[[780,12,22],[31,20,17],[8.4,6.6],[.18,.7,1.15],.1],[[768,13,3],[41,26,21],[9.6,7.4],[.12,.6,1.02],.04],[[763,13,-16],[45,28,22],[10,7.6],[.08,.54,.95],-.01],[[768,13,-35],[41,26,20],[9.6,7.3],[.06,.48,.88],-.06]].map(([k,L,R,A,ps])=>{let p=[k],q=k;for(let i=0;i<3;i++){let t=A[i],d=[-cos(t)*cos(ps),sin(t),-cos(t)*sin(ps)];q=q.map((v,j)=>v+d[j]*L[i]);p.push(q)}return[p,R]}),
TH=[[838,12,-32],[812,15,-52],[793,20,-58],[777,27,-50]],RC=cos(.42),RS=sin(.42),SX=0,
sdf=(x,Y,Z)=>{x-=SX;Y-=17;Z+=6;let y=Y*RC+Z*RS,z=-Y*RS+Z*RC-6//roll:the hand rests on its little-finger edge,palm turned toward the ember
let bx=abs(x-812)-30,by=abs(y-13)-1,bz=abs(z+7)-22,d=HY(max(bx,0),max(by,0),max(bz,0))+min(max(bx,by,bz),0)-13,f=1e9
for(let[p,R]of FG)for(let i=0;i<3;i++)f=min(f,cap(x,y,z,p[i],p[i+1],R[0]-(R[0]-R[1])*i/3,R[0]-(R[0]-R[1])*(i+1)/3))
d=sm(d,f,7)
let t=min(cap(x,y,z,TH[0],TH[1],16,11),cap(x,y,z,TH[1],TH[2],10.5,9),cap(x,y,z,TH[2],TH[3],9,7.8));d=sm(d,t,12)
d=sm(d,cap(x,y,z,[850,17,-6],[1010,24,6],23,28),16)//wrist,loose,into the dark
return -sm(-d,ell(x,y,z,[800,36,-8],[40,16,28]),7)},//the hollow of the cup
//ember as a point light in front of the bowl's wall
L=[E[0],(Y0-E[1]+150*se)/ce,150],x0=630,x1=1040,y0=660,y1=830,mg=99,
ray=(u,v)=>{let Z=130,Yy=(v+Z*se)/ce,t=0;for(let i=0;i<90&&t<280;i++){let d=sdf(u,Yy-se*t,Z-ce*t);if(d<.05)return[u,Yy-se*t,Z-ce*t];t+=d}},
gap=(x,y)=>{let dx=x-BX,dy=y-BY;return dy>0?HY(dx,dy)-BR:HY(dx,dy*BR/RY)-BR}
//first a coarse look:slide the hand until the fingertips stop a clear dark gap short of the glaze
for(let py=y0;py<y1;py+=2)for(let px=x0;px<x1;px+=2)if(ray(px,Y0-py))mg=min(mg,gap(px,py))
SX=GAP-mg;mg=99
for(let py=y0;py<y1;py++)for(let px=x0;px<x1;px++){let A=[0,0,0],cv=0
for(let s=0;s<4;s++){let u=px+.25+.5*(s&1),r=ray(u,Y0-(py+.25+.5*(s>>1)));if(!r)continue
let[X,y,z]=r,e=.4,n=[sdf(X+e,y,z)-sdf(X-e,y,z),sdf(X,y+e,z)-sdf(X,y-e,z),sdf(X,y,z+e)-sdf(X,y,z-e)],nl=HY(...n);n=n.map(a=>a/nl)
let l=[L[0]-X,L[1]-y,L[2]-z],dl=HY(...l);l=l.map(a=>a/dl)
let nd=n[0]*l[0]+n[1]*l[1]+n[2]*l[2],sh=1,st=2//soft shadow toward the ember
for(let k=0;k<24&&st<120;k++){let h=sdf(X+l[0]*st,y+l[1]*st,z+l[2]*st);sh=min(sh,6*h/st);if(sh<.02)break;st+=max(h,1.5)}
sh=C1(sh)
let fall=1/(1+(dl/165)**2),fade=sf(905+SX,815+SX,X),dif=C1((nd+.3)/1.3)**1.5*(.25+.75*sh),sss=C1(1-abs(nd+.1)*2.2)*.5,Ii=fall*fade*2.6
let c=[200*dif+120*sss,34*dif+10*sss,13*dif+3*sss].map(a=>a*Ii)
let hv=[l[0],l[1]+se,l[2]+ce],hl=HY(...hv),sp=max(0,(n[0]*hv[0]+n[1]*hv[1]+n[2]*hv[2])/hl)**24*sh*Ii
c=c.map((a,i)=>a+[90,40,25][i]*sp)
for(let q=0;q<3;q++)A[q]+=c[q];cv++}
if(!cv)continue
let j=(py*W+px)*4;for(let q=0;q<3;q++)P[j+q]=P[j+q]*(1-cv/4)+A[q]/4
mg=min(mg,gap(px,py))}
return mg}
